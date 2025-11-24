package com.onlinechat.chat.lord;


import java.util.List;

import com.onlinechat.chat.entityy.Messages;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class MessageRequest {
	 
private String sender;
private String content;
private String roomId;

}
