$gwx76_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_15 || [];
function gz$gwx76_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'toper cal-flex'])
Z([3,'item'])
Z([3,'日一二三四五六'])
Z([3,'index'])
Z([3,'cal-flex-item cal-toper-item'])
Z([a,[[7],[3,'item']]])
Z(z[5])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[5])
Z([3,'cal-month'])
Z([3,'cal-month-line'])
Z([[2,'>='],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]])
Z([a,[[2,'+'],[[7],[3,'currentYear']],[1,1]]])
Z([a,[[7],[3,'currentYear']]])
Z([a,[3,'年'],[[2,'+'],[[2,'%'],[[2,'+'],[[7],[3,'index']],[[7],[3,'firstMonth']]],[1,12]],[1,1]],[3,'月 ']])
Z([3,'cal-month-days'])
Z([3,'it'])
Z([[7],[3,'month']])
Z([3,'date'])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([3,'cal-date-top'])
Z([a,[[6],[[7],[3,'it']],[3,'desc']]])
Z([a,[3,'cal-date-day '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'price']],[1,''],[1,'cal-date-notop']]])
Z([a,[[6],[[7],[3,'it']],[3,'text']]])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']]])
Z([3,'cal-date-bottom'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]])
Z([3,'入住'])
Z([[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]])
Z([3,'离店'])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([a,[3,'cal-date-bottom '],[[2,'?:'],[[6],[[7],[3,'it']],[3,'isLowest']],[1,'cal-date-lowest'],[1,'']]])
Z([a,[3,'￥'],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
Z([3,'cal-tip'])
Z([a,[3,' 请选择'],[[2,'?:'],[[2,'==='],[[7],[3,'state']],[1,1]],[1,'入住'],[1,'离店']],[3,'日期 ']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_15=true;
var x=['./flight/platform/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_15_1()
var lOY=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var aPY=_n('view')
_rz(z,aPY,'class',2,e,s,gg)
var tQY=_v()
_(aPY,tQY)
var eRY=function(oTY,bSY,xUY,gg){
var fWY=_n('view')
_rz(z,fWY,'class',6,oTY,bSY,gg)
var cXY=_oz(z,7,oTY,bSY,gg)
_(fWY,cXY)
_(xUY,fWY)
return xUY
}
tQY.wxXCkey=2
_2z(z,4,eRY,e,s,gg,tQY,'item','index','index')
_(lOY,aPY)
var hYY=_v()
_(lOY,hYY)
var oZY=function(o2Y,c1Y,l3Y,gg){
var t5Y=_n('view')
_rz(z,t5Y,'class',12,o2Y,c1Y,gg)
var e6Y=_n('view')
_rz(z,e6Y,'class',13,o2Y,c1Y,gg)
var b7Y=_v()
_(e6Y,b7Y)
if(_oz(z,14,o2Y,c1Y,gg)){b7Y.wxVkey=1
var o8Y=_n('text')
var x9Y=_oz(z,15,o2Y,c1Y,gg)
_(o8Y,x9Y)
_(b7Y,o8Y)
}
else{b7Y.wxVkey=2
var o0Y=_n('text')
var fAZ=_oz(z,16,o2Y,c1Y,gg)
_(o0Y,fAZ)
_(b7Y,o0Y)
}
var cBZ=_oz(z,17,o2Y,c1Y,gg)
_(e6Y,cBZ)
b7Y.wxXCkey=1
_(t5Y,e6Y)
var hCZ=_n('view')
_rz(z,hCZ,'class',18,o2Y,c1Y,gg)
var cEZ=_v()
_(hCZ,cEZ)
var oFZ=function(aHZ,lGZ,tIZ,gg){
var bKZ=_mz(z,'view',['bindtap',22,'class',1,'data-date',2,'data-price',3,'data-text',4],[],aHZ,lGZ,gg)
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,27,aHZ,lGZ,gg)){oLZ.wxVkey=1
var fOZ=_n('view')
_rz(z,fOZ,'class',28,aHZ,lGZ,gg)
var cPZ=_oz(z,29,aHZ,lGZ,gg)
_(fOZ,cPZ)
_(oLZ,fOZ)
}
var hQZ=_n('view')
_rz(z,hQZ,'class',30,aHZ,lGZ,gg)
var oRZ=_oz(z,31,aHZ,lGZ,gg)
_(hQZ,oRZ)
_(bKZ,hQZ)
var xMZ=_v()
_(bKZ,xMZ)
if(_oz(z,32,aHZ,lGZ,gg)){xMZ.wxVkey=1
var cSZ=_n('view')
_rz(z,cSZ,'class',33,aHZ,lGZ,gg)
var oTZ=_v()
_(cSZ,oTZ)
if(_oz(z,34,aHZ,lGZ,gg)){oTZ.wxVkey=1
var lUZ=_n('text')
var aVZ=_oz(z,35,aHZ,lGZ,gg)
_(lUZ,aVZ)
_(oTZ,lUZ)
}
else if(_oz(z,36,aHZ,lGZ,gg)){oTZ.wxVkey=2
var tWZ=_n('text')
var eXZ=_oz(z,37,aHZ,lGZ,gg)
_(tWZ,eXZ)
_(oTZ,tWZ)
}
oTZ.wxXCkey=1
_(xMZ,cSZ)
}
var oNZ=_v()
_(bKZ,oNZ)
if(_oz(z,38,aHZ,lGZ,gg)){oNZ.wxVkey=1
var bYZ=_n('view')
_rz(z,bYZ,'class',39,aHZ,lGZ,gg)
var oZZ=_n('text')
var x1Z=_oz(z,40,aHZ,lGZ,gg)
_(oZZ,x1Z)
_(bYZ,oZZ)
_(oNZ,bYZ)
}
oLZ.wxXCkey=1
xMZ.wxXCkey=1
oNZ.wxXCkey=1
_(tIZ,bKZ)
return tIZ
}
cEZ.wxXCkey=2
_2z(z,20,oFZ,o2Y,c1Y,gg,cEZ,'it','index','date')
var oDZ=_v()
_(hCZ,oDZ)
if(_oz(z,41,o2Y,c1Y,gg)){oDZ.wxVkey=1
var o2Z=_n('view')
_rz(z,o2Z,'class',42,o2Y,c1Y,gg)
var f3Z=_oz(z,43,o2Y,c1Y,gg)
_(o2Z,f3Z)
_(oDZ,o2Z)
}
oDZ.wxXCkey=1
_(t5Y,hCZ)
_(l3Y,t5Y)
return l3Y
}
hYY.wxXCkey=2
_2z(z,10,oZY,e,s,gg,hYY,'month','index','index')
_(r,lOY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/platform/calendar/calendar.wxml'] = [$gwx76_XC_15, './flight/platform/calendar/calendar.wxml'];else __wxAppCode__['flight/platform/calendar/calendar.wxml'] = $gwx76_XC_15( './flight/platform/calendar/calendar.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['flight/platform/calendar/calendar.wxss'] = setCssToHead(["body{background:#f6f6f6;font-size:",[0,30],";padding-bottom:",[0,50],"}\n.",[1],"cal-flex{align-items:center;-webkit-align-items:center;display:flex;display:-webkit-flex;flex-direction:row;-webkit-flex-direction:row;justify-content:space-between;-webkit-justify-content:space-between}\n.",[1],"cal-flex .",[1],"cal-flex-item{flex:1;-webkit-flex:1;overflow:hidden}\n.",[1],"toper{background-color:#fff;color:#666;position:fixed;width:100%;z-index:20}\n.",[1],"cal-toper-item{color:#888;font-size:",[0,30],";height:",[0,60],";line-height:",[0,60],";text-align:center}\n.",[1],"cal-toper-item:first-child,.",[1],"cal-toper-item:last-child{color:#f24e4c}\n.",[1],"current{display:none;position:fixed;top:",[0,60],";z-index:10}\n.",[1],"cal-month,.",[1],"current{background-color:#fff}\n.",[1],"cal-month{border-top:",[0,1]," solid #eee;font-size:0;padding-top:",[0,60],";position:relative}\n.",[1],"cal-month:not(:last-child){margin-bottom:",[0,20],"}\n.",[1],"cal-month:after{border-top:",[0,1]," solid #eee;bottom:0;content:\x22\x22;height:0;left:0;position:absolute;width:100%}\n.",[1],"cal-month .",[1],"cal-month-line{background-color:#fff;border-bottom:",[0,1]," solid #eee;font-size:",[0,32],";height:",[0,70],";line-height:",[0,70],";text-align:center;width:100%}\n.",[1],"cal-date,.",[1],"cal-month .",[1],"cal-month-days{overflow:hidden}\n.",[1],"cal-date{border-bottom:",[0,1]," solid #eee;box-sizing:border-box;display:inline-block;height:",[0,100],";padding:",[0,8]," 0 0;position:relative;text-align:center;vertical-align:top;width:14.2857%}\n.",[1],"cal-date-day{color:#000;font-size:",[0,30],";height:",[0,30],";line-height:",[0,30],";margin:",[0,28]," 0}\n.",[1],"cal-date-bottom,.",[1],"cal-date-top{color:#b2b2b2;font-size:",[0,20],";height:",[0,20],";left:0;line-height:",[0,20],";position:absolute;width:100%}\n.",[1],"cal-date-lowest{color:#f24e4c}\n.",[1],"cal-date-top{top:",[0,8],"}\n.",[1],"cal-date-bottom{bottom:",[0,8],"}\n.",[1],"cal-colored{background-color:#f24e4c;border-radius:",[0,4],"}\n.",[1],"cal-colored .",[1],"cal-date-bottom,.",[1],"cal-colored .",[1],"cal-date-day,.",[1],"cal-colored .",[1],"cal-date-top{color:#fff}\n.",[1],"cal-between{opacity:.2}\n.",[1],"cal-tip{background-color:rgba(0,0,0,.5);border-radius:",[0,5],";bottom:",[0,100],";color:#fff;font-size:",[0,24],";left:50%;margin-left:",[0,-90],";padding:",[0,10],";pointer-events:none;position:fixed;text-align:center;width:",[0,180],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./flight/platform/calendar/calendar.wxss:1:1)",{path:"./flight/platform/calendar/calendar.wxss"});
}