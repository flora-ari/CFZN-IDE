#include <Arduino.h>
#include <DFString.h>
#include <SimpleList.h>
String mind_s_symbol_119d9c3727645bbbbbd0 = "";
String mind_s_symbol_2551fc93c3546e1b6b33 = "";
SimpleList<String> mind_l_symbol_616020bccb2a14a7c7b6;
void DF_s_a2b5b3aaf6e4cadc0b06(String mind_s_symbol_16f3a57f6379d706aa0a);
void setup() {
Serial.begin(9600);
mind_s_symbol_2551fc93c3546e1b6b33 = (dfstring.substring("hello",0,1,0,3));
mind_l_symbol_616020bccb2a14a7c7b6.push_back(mind_s_symbol_2551fc93c3546e1b6b33);
mind_s_symbol_119d9c3727645bbbbbd0 = mind_l_symbol_616020bccb2a14a7c7b6.size();
DF_s_a2b5b3aaf6e4cadc0b06("中文");
}
void loop() {
if (0) {
	}
	else if (0) {
		delay(100);
	}
}
void DF_s_a2b5b3aaf6e4cadc0b06(String mind_s_symbol_16f3a57f6379d706aa0a) {
Serial.println(mind_s_symbol_16f3a57f6379d706aa0a);
}
