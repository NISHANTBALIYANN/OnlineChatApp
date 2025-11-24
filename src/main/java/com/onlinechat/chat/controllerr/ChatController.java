package com.onlinechat.chat.controllerr;

import java.time.LocalDateTime;

import org.apache.logging.log4j.message.Message;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestBody;

import com.onlinechat.chat.entityy.Messages;
import com.onlinechat.chat.entityy.Room;
import com.onlinechat.chat.lord.MessageRequest;
import com.onlinechat.chat.repositoryy.RoomRepository;

@Controller
public class ChatController {
private RoomRepository roomrepository;
public ChatController(RoomRepository roomrepository) {
	this.roomrepository = roomrepository;
}
@MessageMapping("/sendmessage/{roomId}")
@SendTo("/topic/room/{roomId}")
@CrossOrigin("http://localhost:5173")
public Messages sendmessage(
		@DestinationVariable String roomId,@RequestBody MessageRequest request) {
	Room room=roomrepository.findByRoomId(request.getRoomId());
	Messages message=new Messages();
	message.setContent(request.getContent());
	message.setSender(request.getSender());
	message.setTimeStamp(LocalDateTime.now());
	if(room!= null) {
		
		room.getMessages().add(message);
		roomrepository.save(room);
	}else {
		System.out.println("room not found");
	}
	
	return message;
}


}
