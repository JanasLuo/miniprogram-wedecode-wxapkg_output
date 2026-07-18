$gwx22_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_1 || [];
function gz$gwx22_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar-sticky'])
Z([[2,'||'],[[6],[[7],[3,'morningBarInfo']],[3,'showMorningBar']],[[2,'=='],[[7],[3,'biz']],[1,2]]])
Z([3,'calendar-tips black2'])
Z([[6],[[7],[3,'morningBarInfo']],[3,'showMorningBar']])
Z([3,'今晨6点前入住，请选“今天凌晨”入住。'])
Z([[2,'=='],[[7],[3,'biz']],[1,2]])
Z([3,'您选的是酒店当地日期'])
Z([a,[3,'calendar-week black2 '],[[2,'?:'],[[7],[3,'tips']],[1,'calendar-week_tips'],[1,'']]])
Z([[7],[3,'tips']])
Z([3,'calendar-module_tips-show'])
Z([a,[[7],[3,'tips']]])
Z([[7],[3,'DAY_NAMES']])
Z([a,[3,'calendar-week_item '],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,6]]],[1,'calendar-week_sun'],[1,'']]])
Z([a,[[7],[3,'item']]])
Z([3,'body'])
Z([[7],[3,'monthDates']])
Z([3,'monthID'])
Z([a,[3,'calendar-month black1 '],[[2,'?:'],[[7],[3,'tips']],[1,'calendar-month_tips'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'monthID']])
Z([a,[3,'top:'],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'morningBarInfo']],[3,'showMorningBar']],[[2,'=='],[[7],[3,'biz']],[1,2]]],[1,'58px'],[1,'30px']]])
Z([a,[3,'\n        '],[[6],[[7],[3,'item']],[3,'monthName']],[3,'\n    ']])
Z([3,'calendar-month_items black1'])
Z([3,'dateItem'])
Z([[6],[[7],[3,'item']],[3,'dates']])
Z([3,'calendar-day'])
Z([a,[3,'autotest_'],[[6],[[7],[3,'dateItem']],[3,'formattedValue']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'calendar-item_checkin'],[1,'']],[3,' calendar-bg '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'stay']],[1,'calendar-item-range'],[1,'']]])
Z([3,'calendar-info_box'])
Z([[2,'!'],[[6],[[7],[3,'dateItem']],[3,'date']]])
Z([3,'calendar-txt'])
Z([[6],[[7],[3,'dateItem']],[3,'outOfRange']])
Z([a,[3,'calendar-txt out-of-range '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'stay']],[1,'calendar-txt_stay'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'calendar-txt_checkin'],[1,'']]])
Z([a,[3,'\n                    '],[[6],[[7],[3,'dateItem']],[3,'date']],[3,'\n                ']])
Z([a,[3,'calendar-txt '],z[31][2],z[31][3],z[31][4],z[31][3],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'holiday']]],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'restday']]]],[[6],[[7],[3,'dateItem']],[3,'today']]],[[6],[[7],[3,'dateItem']],[3,'tomorrow']]],[[6],[[7],[3,'dateItem']],[3,'choose']]],[1,''],[1,'font-bule']]])
Z([a,z[32][1],[[2,'||'],[[6],[[7],[3,'dateItem']],[3,'todayDateForMorning']],[[6],[[7],[3,'dateItem']],[3,'date']]],z[32][3]])
Z([[2,'&&'],[[6],[[7],[3,'dateItem']],[3,'info']],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'title']]])
Z([a,[3,'calendar-price '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'calendar-price_checkin'],[1,'']]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'titleColor']],[[2,'+'],[[2,'+'],[1,'color:'],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'titleColor']]],[1,';']],[1,'']])
Z([a,z[32][1],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'title']],z[32][3]])
Z([[2,'&&'],[[6],[[7],[3,'dateItem']],[3,'info']],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'subTitle']]])
Z([3,'calendar-title calendar-checkin'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'subTitleColor']],[[2,'+'],[1,'color:'],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'subTitleColor']]],[1,'']])
Z([a,z[32][1],[[6],[[6],[[7],[3,'dateItem']],[3,'info']],[3,'subTitle']],z[32][3]])
Z([[6],[[7],[3,'dateItem']],[3,'todayTomorrowText']])
Z([a,[3,'cal-today-tomorrow black1 '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'cal-checkin-text'],[1,'']],z[31][3],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'outOfRange']],[1,'out-of-range'],[1,'']]])
Z([a,z[32][1],[[6],[[7],[3,'dateItem']],[3,'todayTomorrowText']],z[32][3]])
Z([[6],[[7],[3,'dateItem']],[3,'holiday']])
Z([a,[3,'calendar-holiday '],z[44][4],z[31][3],z[31][4],z[31][3],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'choose']]],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'outOfRange']]]],[1,'font-bule'],[1,'']]])
Z([a,z[32][3],[[6],[[7],[3,'dateItem']],[3,'holiday']],[3,'\n            ']])
Z([[6],[[7],[3,'dateItem']],[3,'workday']])
Z([a,[3,'calendar-work '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'calendar-work_checkin'],[1,'']],z[31][3],z[44][4]])
Z([3,'班'])
Z([[6],[[7],[3,'dateItem']],[3,'restday']])
Z([a,[3,'calendar-rest black1 '],[[2,'?:'],[[6],[[7],[3,'dateItem']],[3,'choose']],[1,'calendar-rest_checkin'],[1,'']],z[31][3],z[44][4]])
Z([3,'休'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'dateItem']],[3,'inDay']],[[7],[3,'inDay']]],[[2,'!'],[[7],[3,'outDay']]]])
Z([[7],[3,'canSameDay']])
Z([3,'calendar-day-tips tips-wrap'])
Z([3,'请选择离店日期\n如需当日离店，请再次点击入住日期'])
Z([3,'calendar-day-tips tips1'])
Z([3,'请选择离店日期'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'dateItem']],[[2,'!'],[[6],[[7],[3,'dateItem']],[3,'outOfRange']]]],[[6],[[7],[3,'dateItem']],[3,'value']]])
Z([3,'onDateTap'])
Z([3,'calendar-bg'])
Z([[6],[[7],[3,'dateItem']],[3,'value']])
Z([[2,'||'],[[6],[[7],[3,'dateItem']],[3,'today']],[[6],[[7],[3,'dateItem']],[3,'yesterday']]])
Z([[7],[3,'showHourroomGif']])
Z([3,'noop'])
Z([3,'cmask hourroom-gif-box'])
Z([3,'hourroom-gif'])
Z([3,'如果需要入住当日离店\n请重复点击入住日期'])
Z([3,'closeHourroomGif'])
Z([3,'hourroom-btn'])
Z([3,'我知道了'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_1=true;
var x=['./pages/hotelsearch/components/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_1_1()
var cI=_n('view')
_rz(z,cI,'class',0,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,1,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',2,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,3,e,s,gg)){aL.wxVkey=1
var eN=_n('text')
var bO=_oz(z,4,e,s,gg)
_(eN,bO)
_(aL,eN)
}
var tM=_v()
_(lK,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
var oP=_n('text')
var xQ=_oz(z,6,e,s,gg)
_(oP,xQ)
_(tM,oP)
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
}
var oR=_n('view')
_rz(z,oR,'class',7,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,8,e,s,gg)){fS.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',9,e,s,gg)
var hU=_oz(z,10,e,s,gg)
_(cT,hU)
_(fS,cT)
}
var oV=_v()
_(oR,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('view')
_rz(z,e2,'class',12,lY,oX,gg)
var b3=_oz(z,13,lY,oX,gg)
_(e2,b3)
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,11,cW,e,s,gg,oV,'item','index','')
fS.wxXCkey=1
_(cI,oR)
oJ.wxXCkey=1
_(r,cI)
var o4=_n('view')
_rz(z,o4,'class',14,e,s,gg)
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['class',17,'id',1,'style',2],[],c8,f7,gg)
var oBB=_oz(z,20,c8,f7,gg)
_(cAB,oBB)
_(h9,cAB)
var lCB=_n('view')
_rz(z,lCB,'class',21,c8,f7,gg)
var aDB=_v()
_(lCB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_mz(z,'view',['class',24,'id',1],[],bGB,eFB,gg)
var oNB=_n('view')
_rz(z,oNB,'class',26,bGB,eFB,gg)
_(oJB,oNB)
var cOB=_n('view')
_rz(z,cOB,'class',27,bGB,eFB,gg)
var aRB=_v()
_(cOB,aRB)
if(_oz(z,28,bGB,eFB,gg)){aRB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',29,bGB,eFB,gg)
_(aRB,tSB)
}
else if(_oz(z,30,bGB,eFB,gg)){aRB.wxVkey=2
var eTB=_n('view')
_rz(z,eTB,'class',31,bGB,eFB,gg)
var bUB=_oz(z,32,bGB,eFB,gg)
_(eTB,bUB)
_(aRB,eTB)
}
else{aRB.wxVkey=3
var oVB=_n('view')
_rz(z,oVB,'class',33,bGB,eFB,gg)
var xWB=_oz(z,34,bGB,eFB,gg)
_(oVB,xWB)
_(aRB,oVB)
}
aRB.wxXCkey=1
var oPB=_v()
_(cOB,oPB)
if(_oz(z,35,bGB,eFB,gg)){oPB.wxVkey=1
var oXB=_mz(z,'view',['class',36,'style',1],[],bGB,eFB,gg)
var fYB=_oz(z,38,bGB,eFB,gg)
_(oXB,fYB)
_(oPB,oXB)
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,39,bGB,eFB,gg)){lQB.wxVkey=1
var cZB=_mz(z,'view',['class',40,'style',1],[],bGB,eFB,gg)
var h1B=_oz(z,42,bGB,eFB,gg)
_(cZB,h1B)
_(lQB,cZB)
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(oJB,cOB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,43,bGB,eFB,gg)){fKB.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',44,bGB,eFB,gg)
var c3B=_oz(z,45,bGB,eFB,gg)
_(o2B,c3B)
_(fKB,o2B)
}
else{fKB.wxVkey=2
var o4B=_v()
_(fKB,o4B)
if(_oz(z,46,bGB,eFB,gg)){o4B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',47,bGB,eFB,gg)
var e8B=_oz(z,48,bGB,eFB,gg)
_(t7B,e8B)
_(o4B,t7B)
}
var l5B=_v()
_(fKB,l5B)
if(_oz(z,49,bGB,eFB,gg)){l5B.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'class',50,bGB,eFB,gg)
var o0B=_oz(z,51,bGB,eFB,gg)
_(b9B,o0B)
_(l5B,b9B)
}
var a6B=_v()
_(fKB,a6B)
if(_oz(z,52,bGB,eFB,gg)){a6B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',53,bGB,eFB,gg)
var oBC=_oz(z,54,bGB,eFB,gg)
_(xAC,oBC)
_(a6B,xAC)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
a6B.wxXCkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,55,bGB,eFB,gg)){cLB.wxVkey=1
var fCC=_v()
_(cLB,fCC)
if(_oz(z,56,bGB,eFB,gg)){fCC.wxVkey=1
var cDC=_n('view')
_rz(z,cDC,'class',57,bGB,eFB,gg)
var hEC=_n('text')
var oFC=_oz(z,58,bGB,eFB,gg)
_(hEC,oFC)
_(cDC,hEC)
_(fCC,cDC)
}
else{fCC.wxVkey=2
var cGC=_n('view')
_rz(z,cGC,'class',59,bGB,eFB,gg)
var oHC=_oz(z,60,bGB,eFB,gg)
_(cGC,oHC)
_(fCC,cGC)
}
fCC.wxXCkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,61,bGB,eFB,gg)){hMB.wxVkey=1
var lIC=_mz(z,'view',['bindtap',62,'class',1,'data-date',2,'data-yester-today',3],[],bGB,eFB,gg)
_(hMB,lIC)
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oHB,oJB)
return oHB
}
aDB.wxXCkey=2
_2z(z,23,tEB,c8,f7,gg,aDB,'dateItem','index','')
_(h9,lCB)
return h9
}
x5.wxXCkey=2
_2z(z,15,o6,e,s,gg,x5,'item','index','monthID')
_(r,o4)
var oH=_v()
_(r,oH)
if(_oz(z,66,e,s,gg)){oH.wxVkey=1
var aJC=_mz(z,'view',['catchtouchmove',67,'class',1],[],e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',69,e,s,gg)
_(aJC,tKC)
var eLC=_n('view')
var bMC=_n('text')
var oNC=_oz(z,70,e,s,gg)
_(bMC,oNC)
_(eLC,bMC)
_(aJC,eLC)
var xOC=_mz(z,'view',['catchtap',71,'class',1],[],e,s,gg)
var oPC=_oz(z,73,e,s,gg)
_(xOC,oPC)
_(aJC,xOC)
_(oH,aJC)
}
var fQC=_mz(z,'view',['bindanimationend',74,'class',1],[],e,s,gg)
_(r,fQC)
oH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelsearch/components/calendar/calendar.wxml'] = [$gwx22_XC_1, './pages/hotelsearch/components/calendar/calendar.wxml'];else __wxAppCode__['pages/hotelsearch/components/calendar/calendar.wxml'] = $gwx22_XC_1( './pages/hotelsearch/components/calendar/calendar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotelsearch/components/calendar/calendar.wxss'] = setCssToHead([[2,"./pages/hotelsearch/components/calendar/calendar.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/hotelsearch/components/calendar/calendar.wxss:1:36674)",{path:"./pages/hotelsearch/components/calendar/calendar.wxss"});
}