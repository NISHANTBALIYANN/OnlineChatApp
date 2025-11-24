
package com.onlinechat.chat.repositoryy;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.onlinechat.chat.entityy.Room;

public interface RoomRepository extends MongoRepository<Room,String>{
Room findByRoomId(String room);
}
 