$gwx97_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_32 || [];
function gz$gwx97_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'fixed-container'])
Z([[7],[3,'tips']])
Z([3,'tips-container'])
Z([3,'tips-text'])
Z([a,[[7],[3,'tips']]])
Z([3,'toper cal-flex'])
Z([3,'item'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'周日']],[1,'周一']],[1,'周二']],[1,'周三']],[1,'周四']],[1,'周五']],[1,'周六']]])
Z(z[8])
Z([3,'cal-flex-item cal-toper-item'])
Z([a,[[7],[3,'item']]])
Z([a,[3,'cal-month-content '],[[2,'?:'],[[7],[3,'isShowGrabBtn']],[1,'show-grab-btn'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTopOfContent']],[3,'px']])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[15])
Z([3,'cal-month'])
Z([3,'cal-month-line'])
Z([[2,'>='],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]])
Z([a,[[2,'+'],[[7],[3,'currentYear']],[1,1]]])
Z([a,[[7],[3,'currentYear']]])
Z([a,[3,'年'],[[2,'+'],[[2,'%'],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]],[1,1]],[3,'月 ']])
Z([3,'cal-month-days'])
Z([3,'ix'])
Z([3,'it'])
Z([[7],[3,'month']])
Z(z[26])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([a,[3,'cal-date-top '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,2]],[1,'cal-date-top-holiday'],[1,'']]])
Z([a,[[6],[[7],[3,'it']],[3,'desc']]])
Z([a,[3,'cal-date-day '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'price']],[1,''],[1,'cal-date-notop']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'it']],[3,'text']],[3,'length']],[1,3]],[1,'cal-date-day-mini'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,2]],[[2,'&&'],[[6],[[7],[3,'it']],[3,'isWeekend']],[[2,'!=='],[[6],[[7],[3,'it']],[3,'holidayStyle']],[1,1]]]],[1,'cal-date-day-holiday'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'disabled']],[1,'cal-date-day-disabled'],[1,'']]])
Z([a,[[6],[[7],[3,'it']],[3,'text']]])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']]])
Z([3,'cal-date-bottom'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]])
Z([3,'入住'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]])
Z([3,'离店'])
Z([[2,'&&'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train-grabticket']]])
Z(z[41])
Z([3,'可多选'])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([a,[3,'cal-date-bottom '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'isLowest']],[1,'cal-date-lowest'],[1,'']]])
Z([a,[3,'￥'],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']],[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z(z[41])
Z([a,[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
Z([3,'cal-tip'])
Z([a,[3,' 请选择'],[[2,'?:'],[[2,'==='],[[7],[3,'state']],[1,1]],[1,'入住'],[1,'离店']],[3,'日期 ']])
Z([[7],[3,'isShowGrabBtn']])
Z([3,'setGrabDates'])
Z([3,'submit'])
Z([3,'text'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_32=true;
var x=['./train/pages/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_32_1()
var tIS=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var bKS=_n('view')
_rz(z,bKS,'class',2,e,s,gg)
var oLS=_v()
_(bKS,oLS)
if(_oz(z,3,e,s,gg)){oLS.wxVkey=1
var xMS=_n('view')
_rz(z,xMS,'class',4,e,s,gg)
var oNS=_n('text')
_rz(z,oNS,'class',5,e,s,gg)
var fOS=_oz(z,6,e,s,gg)
_(oNS,fOS)
_(xMS,oNS)
_(oLS,xMS)
}
var cPS=_n('view')
_rz(z,cPS,'class',7,e,s,gg)
var hQS=_v()
_(cPS,hQS)
var oRS=function(oTS,cSS,lUS,gg){
var tWS=_n('view')
_rz(z,tWS,'class',11,oTS,cSS,gg)
var eXS=_oz(z,12,oTS,cSS,gg)
_(tWS,eXS)
_(lUS,tWS)
return lUS
}
hQS.wxXCkey=2
_2z(z,9,oRS,e,s,gg,hQS,'item','index','item')
_(bKS,cPS)
oLS.wxXCkey=1
_(tIS,bKS)
var bYS=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oZS=_v()
_(bYS,oZS)
var x1S=function(f3S,o2S,c4S,gg){
var o6S=_n('view')
_rz(z,o6S,'class',19,f3S,o2S,gg)
var c7S=_n('view')
_rz(z,c7S,'class',20,f3S,o2S,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,21,f3S,o2S,gg)){o8S.wxVkey=1
var l9S=_n('text')
var a0S=_oz(z,22,f3S,o2S,gg)
_(l9S,a0S)
_(o8S,l9S)
}
else{o8S.wxVkey=2
var tAT=_n('text')
var eBT=_oz(z,23,f3S,o2S,gg)
_(tAT,eBT)
_(o8S,tAT)
}
var bCT=_oz(z,24,f3S,o2S,gg)
_(c7S,bCT)
o8S.wxXCkey=1
_(o6S,c7S)
var oDT=_n('view')
_rz(z,oDT,'class',25,f3S,o2S,gg)
var oFT=_v()
_(oDT,oFT)
var fGT=function(hIT,cHT,oJT,gg){
var oLT=_mz(z,'view',['bindtap',30,'class',1,'data-date',2,'data-price',3,'data-text',4],[],hIT,cHT,gg)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,35,hIT,cHT,gg)){lMT.wxVkey=1
var bQT=_n('view')
_rz(z,bQT,'class',36,hIT,cHT,gg)
var oRT=_oz(z,37,hIT,cHT,gg)
_(bQT,oRT)
_(lMT,bQT)
}
var xST=_n('view')
_rz(z,xST,'class',38,hIT,cHT,gg)
var oTT=_oz(z,39,hIT,cHT,gg)
_(xST,oTT)
_(oLT,xST)
var aNT=_v()
_(oLT,aNT)
if(_oz(z,40,hIT,cHT,gg)){aNT.wxVkey=1
var fUT=_n('view')
_rz(z,fUT,'class',41,hIT,cHT,gg)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,42,hIT,cHT,gg)){cVT.wxVkey=1
var hWT=_n('text')
var oXT=_oz(z,43,hIT,cHT,gg)
_(hWT,oXT)
_(cVT,hWT)
}
else if(_oz(z,44,hIT,cHT,gg)){cVT.wxVkey=2
var cYT=_n('text')
var oZT=_oz(z,45,hIT,cHT,gg)
_(cYT,oZT)
_(cVT,cYT)
}
cVT.wxXCkey=1
_(aNT,fUT)
}
else if(_oz(z,46,hIT,cHT,gg)){aNT.wxVkey=2
var l1T=_n('view')
_rz(z,l1T,'class',47,hIT,cHT,gg)
var a2T=_oz(z,48,hIT,cHT,gg)
_(l1T,a2T)
_(aNT,l1T)
}
var tOT=_v()
_(oLT,tOT)
if(_oz(z,49,hIT,cHT,gg)){tOT.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',50,hIT,cHT,gg)
var e4T=_n('text')
var b5T=_oz(z,51,hIT,cHT,gg)
_(e4T,b5T)
_(t3T,e4T)
_(tOT,t3T)
}
var ePT=_v()
_(oLT,ePT)
if(_oz(z,52,hIT,cHT,gg)){ePT.wxVkey=1
var o6T=_n('view')
_rz(z,o6T,'class',53,hIT,cHT,gg)
var x7T=_n('text')
var o8T=_oz(z,54,hIT,cHT,gg)
_(x7T,o8T)
_(o6T,x7T)
_(ePT,o6T)
}
lMT.wxXCkey=1
aNT.wxXCkey=1
tOT.wxXCkey=1
ePT.wxXCkey=1
_(oJT,oLT)
return oJT
}
oFT.wxXCkey=2
_2z(z,28,fGT,f3S,o2S,gg,oFT,'it','ix','ix')
var xET=_v()
_(oDT,xET)
if(_oz(z,55,f3S,o2S,gg)){xET.wxVkey=1
var f9T=_n('view')
_rz(z,f9T,'class',56,f3S,o2S,gg)
var c0T=_oz(z,57,f3S,o2S,gg)
_(f9T,c0T)
_(xET,f9T)
}
xET.wxXCkey=1
_(o6S,oDT)
_(c4S,o6S)
return c4S
}
oZS.wxXCkey=2
_2z(z,17,x1S,e,s,gg,oZS,'month','index','index')
_(tIS,bYS)
var eJS=_v()
_(tIS,eJS)
if(_oz(z,58,e,s,gg)){eJS.wxVkey=1
var hAU=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
var oBU=_n('view')
_rz(z,oBU,'class',61,e,s,gg)
var cCU=_oz(z,62,e,s,gg)
_(oBU,cCU)
_(hAU,oBU)
_(eJS,hAU)
}
eJS.wxXCkey=1
_(r,tIS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/calendar/calendar.wxml'] = [$gwx97_XC_32, './train/pages/calendar/calendar.wxml'];else __wxAppCode__['train/pages/calendar/calendar.wxml'] = $gwx97_XC_32( './train/pages/calendar/calendar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/calendar/calendar.wxss'] = setCssToHead(["body{background:#f6f6f6;font-size:",[0,30],";padding-bottom:",[0,50],"}\n.",[1],"fixed-container{position:fixed;width:100%;z-index:20}\n.",[1],"tips-container{background:#fffae0;padding:",[0,18]," ",[0,36],"}\n.",[1],"tips-text{color:#c28100;font-size:",[0,22],";line-height:",[0,24],"}\n.",[1],"cal-flex{align-items:center;-webkit-align-items:center;display:flex;display:-webkit-flex;flex-direction:row;-webkit-flex-direction:row;justify-content:space-between;-webkit-justify-content:space-between}\n.",[1],"cal-flex .",[1],"cal-flex-item{flex:1;-webkit-flex:1;overflow:hidden}\n.",[1],"toper{background-color:#fff;color:#666;width:100%}\n.",[1],"cal-toper-item{color:#888;font-size:",[0,30],";height:",[0,60],";line-height:",[0,60],";text-align:center}\n.",[1],"cal-toper-item:first-child,.",[1],"cal-toper-item:last-child{color:#f24e4c}\n.",[1],"current{background-color:#fff;display:none;position:fixed;top:",[0,60],";z-index:10}\n.",[1],"cal-month-content{padding-top:",[0,60],"}\n.",[1],"cal-month{background-color:#fff;border-top:",[0,1]," solid #eee;font-size:0;position:relative}\n.",[1],"cal-month:after{border-top:",[0,1]," solid #eee;bottom:0;content:\x22\x22;height:0;left:0;position:absolute;width:100%}\n.",[1],"cal-month .",[1],"cal-month-line{background-color:#f7f7f7;border-bottom:",[0,1]," solid #eee;font-size:",[0,32],";height:",[0,81],";line-height:",[0,81],";text-align:center;width:100%}\n.",[1],"cal-date,.",[1],"cal-month .",[1],"cal-month-days{overflow:hidden}\n.",[1],"cal-date{box-sizing:border-box;display:inline-block;height:",[0,130],";padding:",[0,8]," 0 0;position:relative;text-align:center;vertical-align:top;width:14.2857%}\n.",[1],"cal-date-day{color:#000;font-size:",[0,30],";height:",[0,42],";line-height:",[0,42],";margin:",[0,38]," 0 ",[0,44],"}\n.",[1],"cal-date-day-holiday{color:#dd3429}\n.",[1],"cal-date-day-mini{font-size:",[0,26],"}\n.",[1],"cal-date-day-disabled{color:rgba(0,0,0,.3)}\n.",[1],"cal-date-bottom,.",[1],"cal-date-top{color:#b2b2b2;font-size:",[0,20],";height:",[0,20],";left:0;line-height:",[0,20],";position:absolute;width:100%}\n.",[1],"cal-date-lowest{color:#f24e4c}\n.",[1],"cal-date-top{color:#da9900;top:",[0,18],"}\n.",[1],"cal-date-top-holiday{color:#dd3429}\n.",[1],"cal-date-bottom{bottom:",[0,18],"}\n.",[1],"cal-colored{background-color:#f24e4c;border:1px solid #fff;border-radius:",[0,4],"}\n.",[1],"cal-colored .",[1],"cal-date-bottom,.",[1],"cal-colored .",[1],"cal-date-day,.",[1],"cal-colored .",[1],"cal-date-top{color:#fff}\n.",[1],"cal-between{opacity:.2}\n.",[1],"cal-tip{background-color:rgba(0,0,0,.5);border-radius:",[0,5],";bottom:",[0,100],";color:#fff;font-size:",[0,24],";left:50%;margin-left:",[0,-90],";padding:",[0,10],";pointer-events:none;position:fixed;text-align:center;width:",[0,180],"}\n.",[1],"show-grab-btn{padding-bottom:",[0,140],"}\n.",[1],"submit{background:#fff;border-top:",[0,1]," solid #e5e5e5;bottom:0;left:0;padding:",[0,20],";position:fixed;right:0}\n.",[1],"text{background-image:linear-gradient(90deg,#ffa82e,#ff8f36);border-radius:4px;color:#fff;font-size:",[0,34],";height:",[0,100],";letter-spacing:.05px;line-height:",[0,100],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/calendar/calendar.wxss:1:1)",{path:"./train/pages/calendar/calendar.wxss"});
}