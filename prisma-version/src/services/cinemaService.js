// ==========================================
// CINEMA SERVICE VỚI PRISMA ORM
// Mô phỏng các chức năng thực tế của hệ thống quản lý rạp chiếu phim
// ==========================================

import prisma from './db.js';

class CinemaService {
    async createCinemaRoomWithDetail(name, quantity, rate, description) {
        const newRoom = await prisma.cinemaRoom.create({
            data: {
                cinemaRoomName: name,
                seatQuantity: quantity,
                roomDetails: {
                    create: [
                        {
                            roomRate: rate,
                            roomDescription: description,
                            activeDate: new Date()
                        }
                    ]
                }
            },
            include: {
                roomDetails: true 
            }
        });

        return newRoom;
    }

    async generateSeatsForRoom(cinemaRoomId, totalSeats) {
        const seatsToCreate = [];
        const columns = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
        let row = 1;

        for (let i = 0; i < totalSeats; i++) {
            const colIndex = i % columns.length;
            if (i > 0 && colIndex === 0) row++;

            seatsToCreate.push({
                cinemaRoomId: cinemaRoomId,
                seatColumn: columns[colIndex],
                seatRow: row,
                seatStatus: 'Available', 
                seatType: row <= 3 ? 'VIP' : 'Normal' 
            });
        }

        const result = await prisma.seat.createMany({
            data: seatsToCreate
        });

        return result.count; 
    }

    async getRoomWithSeats(cinemaRoomId) {
        const room = await prisma.cinemaRoom.findUnique({
            where: { cinemaRoomId: cinemaRoomId },
            include: {
                seats: {
                    orderBy: [
                        { seatRow: 'asc' },
                        { seatColumn: 'asc' }
                    ]
                },
                roomDetails: {
                    orderBy: { activeDate: 'desc' },
                    take: 1
                }
            }
        });

        if (!room) throw new Error('Cinema room not found');
        return room;
    }

    async bookSeat(seatId, userId) {
        const updatedSeat = await prisma.$transaction(async (tx) => {
            const seat = await tx.seat.findUnique({ where: { seatId } });
            
            if (seat.seatStatus === 'Booked') {
                throw new Error('Seat is already booked!');
            }

            return await tx.seat.update({
                where: { seatId },
                data: { seatStatus: 'Booked' }
            });
        });

        return updatedSeat;
    }
}

export default new CinemaService();
