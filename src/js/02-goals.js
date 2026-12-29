// ---------- Goals ----------
// Each goal numbers its own lifts, so changing goal never mixes up saved sets. 0-9 belong to the first plan's logs.
// Warm-ups are numbered from 100 and stretches from 200, ten apart for each goal.
const UP='wwalk 1 5|armc 1 10|apart 2 12|catcow 1 8',LOW='wbike 1 5|legsw 1 10|wsquat 2 10|wbridge 1 12',ALL='wwalk 1 5|armc 1 10|legsw 1 10|wsquat 2 10',SU='schest child stri',SL='squad sham scalf',SA='schest sham hipf child';
const GOALS={
ath:{n:'Athletic fit',p:'arnold',t:'Lean, strong and quick. A bit of everything.',base:20,rest:90,d:{
1:['Upper','bench 4 6 8|csrow 3 8 12|arnold 3 8 12|wpull 3 10 12|curl 2 10 12|pushdown 2 12 15','decl 3 12 20','walk 1 15 15',UP,SU],
2:['Lower','squat 4 6 8|rdl 3 8 10|lcurl 3 12 15|abduct 3 12 15|calf 3 12 15','plank 3 30 45','bike 1 10 10',LOW,SL],
4:['Push','ibench 3 8 10|pecdeck 3 12 15|lhfly 3 12 15|clateral 4 12 15|ohext 3 12 15','lraise 3 10 12','hiit 1 18 18','wwalk 1 5|armc 1 10|apart 2 12|wpush 1 8','schest stri cobra'],
5:['Pull','cpull 3 8 12|crow 3 10 12|hyper 3 10 12|facepull 3 12 15|preacher 3 10 12|hammer 2 12 15|farmer 3 30 45','splank 2 20 40','walk 1 20 20','wwalk 1 5|jack 1 20|catcow 1 8|apart 2 12','child schest knee'],
6:['Legs','legpress 4 10 12|bulgar 3 8 10|legext 3 12 15|lcurl 3 12 15|adduct 3 12 15|calf 3 12 15','decl 3 12 20','bike 1 10 10','wbike 1 5|legsw 1 10|wlunge 1 6|wbridge 1 12','squad sham hipf knee scalf']}},
mus:{n:'Build muscle',p:'dbcurl',t:'More sets for each muscle, less cardio.',base:40,rest:90,d:{
1:['Push','bench 4 6 10|incline 3 8 12|dbohp 3 8 12|fly 3 12 15|lateral 3 12 15|pushdown 3 10 15','crunchc 3 12 15','walk 1 10 10','wwalk 1 5|armc 1 10|apart 2 12|wpush 1 8',SU],
2:['Pull','pulldown 4 8 12|row 3 8 10|crow 3 10 12|facepull 3 12 15|curl 3 8 12|hammer 2 10 12','revcr 3 10 15','walk 1 10 10',UP,'child schest knee'],
4:['Legs','squat 4 6 10|rdl 3 8 10|legpress 3 10 12|lcurl 3 10 15|calf 4 10 15','plank 3 30 45','bike 1 8 8',LOW,SL],
5:['Upper','ibench 3 8 10|csrow 3 8 12|macohp 3 10 12|wpull 3 10 12|clateral 3 12 15|incurl 2 10 12|ohext 2 10 15','lraise 3 10 12','walk 1 10 10',UP,'schest stri cobra'],
6:['Lower','thrust 4 8 12|bulgar 3 8 10|legext 3 12 15|sitcurl 3 12 15|scalfr 3 12 15','decl 3 12 20','bike 1 8 8',LOW,'squad sham hipf knee scalf']}},
fat:{n:'Lose fat',p:'bike',t:'Lifting to keep muscle, plus longer cardio.',base:60,rest:90,d:{
1:['Upper','bench 3 8 10|csrow 3 8 12|dbohp 2 10 12|wpull 3 10 12|pushdown 2 12 15','plank 3 30 45','walk 1 25 25',UP,SU],
2:['Lower','squat 3 8 10|rdl 3 8 10|lunge 2 10 12|lcurl 2 12 15|calf 2 12 15','revcr 3 10 15','bike 1 25 25',LOW,SL],
4:['Upper B','incline 3 8 12|crow 3 10 12|macohp 2 10 12|pulldown 3 10 12|dbcurl 2 12 15','bug 3 8 12','hiit 1 18 18',UP,'schest stri cobra'],
5:['Lower B','legpress 3 10 12|thrust 3 8 12|goblet 2 10 12|sitcurl 2 12 15|abduct 2 12 15','splank 2 20 40','walk 1 30 30',LOW,'squad sham hipf knee']}},
str:{n:'Get stronger',p:'squat',t:'Heavy basics, few reps, long rests.',base:80,rest:180,d:{
1:['Squat','squat 5 3 5|legpress 3 6 8|lcurl 3 8 10|calf 3 10 12','plank 3 30 45','bike 1 8 8',LOW,SL],
2:['Bench','bench 5 3 5|dbbench 3 6 8|crow 4 6 10|pushdown 3 8 12|facepull 2 12 15','crunchc 3 10 15','walk 1 10 10',UP,SU],
4:['Deadlift','dead 4 3 5|bulgar 3 6 8|hyper 2 10 12|farmer 3 30 45','hang 3 8 12','bike 1 8 8',LOW,'squad sham hipf knee'],
5:['Press','ohp 5 3 5|pullup 3 4 8|ibench 3 5 8|csrow 3 6 10|curl 2 8 12','lraise 3 8 12','walk 1 10 10',UP,'schest stri cobra']}},
fit:{n:'Stay fit',p:'goblet',t:'Three simple full-body days for health.',base:300,rest:90,d:{
1:['Full body A','goblet 3 8 12|cpress 3 8 12|crow 3 10 12|dbrdl 2 10 12','plank 2 20 40','walk 1 20 20',ALL,SA],
3:['Full body B','legpress 3 10 12|pulldown 3 10 12|dbohp 2 10 12|bridge 2 12 15','bug 2 8 12','bike 1 20 20',ALL,SA],
5:['Full body C','lunge 2 8 10|dbbench 3 8 12|csrow 3 8 12|sitcurl 2 12 15','splank 2 20 30','walk 1 25 25',ALL,SA]}}};
const GK=Object.keys(GOALS);

