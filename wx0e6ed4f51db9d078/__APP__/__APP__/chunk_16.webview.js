$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLogin']])
Z([[2,'=='],[[6],[[7],[3,'cardList']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'no_schedule_back'])
Z([[2,'?:'],[[7],[3,'isLoading']],[1,'view_hidden'],[1,'no_schedule_view']])
Z([3,'no_schedule_icon'])
Z([3,'https://pages.c-ctrip.com/schedule/pic/icon/wxctc.png'])
Z([3,'no_schedule_maintext'])
Z([3,'您暂时还没有行程'])
Z([3,'noschedule-add-content-view'])
Z([3,'showScheduleLayer'])
Z([3,'custom-button-for-compt'])
Z([3,'add-view'])
Z([3,'add-btn'])
Z([3,'关注航班/火车动态'])
Z([3,'only_travel_plan'])
Z([3,'empty-schedule-container'])
Z([3,'empty_schedule_icon'])
Z([3,'https://pages.c-ctrip.com/schedule/pic/wxxcx/image_sousuo.png'])
Z([3,'empty_schedule_title'])
Z(z[8])
Z([[6],[[7],[3,'travelPlanList']],[1,0]])
Z([3,'concern-train-view'])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'vertical_line'])
Z([3,'scroll_login'])
Z([[7],[3,'positionId']])
Z(z[29])
Z([[7],[3,'cardList']])
Z([3,'smartTripId'])
Z([[6],[[7],[3,'item']],[3,'positionId']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'activity']],[1,null]])
Z([3,'deleteCard'])
Z([3,'touchCancel'])
Z([3,'touchEnd'])
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([[7],[3,'item']])
Z([3,'timeline-tips'])
Z([3,'暂时只能查看火车、汽车、飞机、酒店、景点门票等相关行程'])
Z([[2,'>'],[[6],[[7],[3,'travelPlanList']],[3,'length']],[1,0]])
Z([3,'travel-list-container'])
Z(z[21])
Z([3,'empty-space'])
Z([3,'add-content-view'])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./pages/schedule/index/index.wxml','addScheduleLayer.wxml','./noLogin/noLogin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var o6H=_n('perinfo-protect-float')
_(r,o6H)
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
var f7H=e_[x[0]].j
var c8H=_v()
_(x5H,c8H)
if(_oz(z,1,e,s,gg)){c8H.wxVkey=1
var h9H=_v()
_(c8H,h9H)
if(_oz(z,2,e,s,gg)){h9H.wxVkey=1
var o0H=_n('view')
_rz(z,o0H,'class',3,e,s,gg)
var cAI=_n('view')
_rz(z,cAI,'class',4,e,s,gg)
var oBI=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(cAI,oBI)
var lCI=_n('text')
_rz(z,lCI,'class',7,e,s,gg)
var aDI=_oz(z,8,e,s,gg)
_(lCI,aDI)
_(cAI,lCI)
var tEI=_n('view')
_rz(z,tEI,'class',9,e,s,gg)
var eFI=_mz(z,'formid-button',['catchtap',10,'formidButtonClass',1],[],e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',12,e,s,gg)
var oHI=_n('view')
_rz(z,oHI,'class',13,e,s,gg)
var xII=_n('text')
var oJI=_oz(z,14,e,s,gg)
_(xII,oJI)
_(oHI,xII)
_(bGI,oHI)
_(eFI,bGI)
_(tEI,eFI)
_(cAI,tEI)
_(o0H,cAI)
_(h9H,o0H)
}
else{h9H.wxVkey=2
var fKI=_n('view')
_rz(z,fKI,'class',15,e,s,gg)
var cLI=_n('view')
_rz(z,cLI,'class',16,e,s,gg)
var hMI=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(cLI,hMI)
var oNI=_n('text')
_rz(z,oNI,'class',19,e,s,gg)
var cOI=_oz(z,20,e,s,gg)
_(oNI,cOI)
_(cLI,oNI)
_(fKI,cLI)
var oPI=_n('travel-plan-view')
_rz(z,oPI,'itemData',21,e,s,gg)
_(fKI,oPI)
var lQI=_n('view')
_rz(z,lQI,'class',22,e,s,gg)
var aRI=_mz(z,'formid-button',['catchtap',23,'formidButtonClass',1],[],e,s,gg)
var tSI=_n('view')
_rz(z,tSI,'class',25,e,s,gg)
var eTI=_n('view')
_rz(z,eTI,'class',26,e,s,gg)
var bUI=_n('text')
var oVI=_oz(z,27,e,s,gg)
_(bUI,oVI)
_(eTI,bUI)
_(tSI,eTI)
_(aRI,tSI)
_(lQI,aRI)
_(fKI,lQI)
_(h9H,fKI)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
h9H.wxXCkey=3
}
else{c8H.wxVkey=2
var xWI=_v()
_(c8H,xWI)
if(_oz(z,28,e,s,gg)){xWI.wxVkey=1
var oXI=_n('view')
_rz(z,oXI,'class',29,e,s,gg)
_(xWI,oXI)
}
var fYI=_mz(z,'scroll-view',['scrollY',-1,'class',30,'scrollIntoView',1],[],e,s,gg)
var h1I=_n('view')
_rz(z,h1I,'class',32,e,s,gg)
_(fYI,h1I)
var o2I=_v()
_(fYI,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_n('view')
_rz(z,e8I,'id',35,l5I,o4I,gg)
var b9I=_mz(z,'card-item',['activity',36,'bindCardDelete',1,'bindCardTouchCancel',2,'bindCardTouchEnd',3,'bindCardTouchMove',4,'bindCardTouchStart',5,'cardData',6],[],l5I,o4I,gg)
_(e8I,b9I)
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=4
_2z(z,33,c3I,e,s,gg,o2I,'item','index','smartTripId')
var o0I=_n('text')
_rz(z,o0I,'class',43,e,s,gg)
var xAJ=_oz(z,44,e,s,gg)
_(o0I,xAJ)
_(fYI,o0I)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,45,e,s,gg)){cZI.wxVkey=1
var oBJ=_n('view')
_rz(z,oBJ,'class',46,e,s,gg)
var fCJ=_n('travel-plan-view')
_rz(z,fCJ,'itemData',47,e,s,gg)
_(oBJ,fCJ)
_(cZI,oBJ)
}
else{cZI.wxVkey=2
var cDJ=_n('view')
_rz(z,cDJ,'class',48,e,s,gg)
_(cZI,cDJ)
}
cZI.wxXCkey=1
cZI.wxXCkey=3
_(c8H,fYI)
var hEJ=_n('view')
_rz(z,hEJ,'class',49,e,s,gg)
var oFJ=_mz(z,'formid-button',['catchtap',50,'formidButtonClass',1],[],e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',52,e,s,gg)
var oHJ=_n('view')
_rz(z,oHJ,'class',53,e,s,gg)
var lIJ=_n('text')
var aJJ=_oz(z,54,e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
_(cGJ,oHJ)
_(oFJ,cGJ)
_(hEJ,oFJ)
_(c8H,hEJ)
xWI.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,x5H,gg);
c8H.wxXCkey=1
c8H.wxXCkey=3
c8H.wxXCkey=3
f7H.pop()
}
else{x5H.wxVkey=2
var tKJ=e_[x[0]].j
_ic(x[2],e_,x[0],e,s,x5H,gg);
tKJ.pop()
}
var eLJ=_mz(z,'view',['bindanimationend',55,'class',1],[],e,s,gg)
_(r,eLJ)
x5H.wxXCkey=1
x5H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/index/index.wxml'] = [$gwx_XC_7, './pages/schedule/index/index.wxml'];else __wxAppCode__['pages/schedule/index/index.wxml'] = $gwx_XC_7( './pages/schedule/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/schedule/index/index.wxss'] = setCssToHead([[2,"./pages/schedule/index/addScheduleLayer.wxss"],[2,"./pages/schedule/index/noLogin/noLogin.wxss"],"body{background-color:#f8f8f8}\n.",[1],"scroll_login,body{height:100%}\n.",[1],"vertical_line{background-color:#eeeef0;height:calc(100% - ",[0,34],");left:",[0,29],";position:absolute;top:",[0,34],";width:",[0,2],";z-index:-1}\n.",[1],"inview{height:100%}\n.",[1],"no_schedule_back{display:flex;flex-grow:1;justify-content:center}\n.",[1],"no_schedule_view{align-items:center;display:flex;flex-direction:column;width:100%}\n.",[1],"no_schedule_icon{height:",[0,500],";width:",[0,750],"}\n.",[1],"empty_schedule_icon{height:",[0,277],";margin-bottom:",[0,45],";margin-top:",[0,100],";width:",[0,304],"}\n.",[1],"empty_schedule_title{color:#333;font-size:",[0,29],";line-height:",[0,44],";margin-bottom:",[0,110],"}\n.",[1],"no_schedule_maintext{color:#666;font-size:",[0,40],";font-weight:bolder;margin-top:",[0,20],"}\n.",[1],"no_schedule_subtext{color:#999;font-size:",[0,28],";margin-top:",[0,28],"}\n.",[1],"view_hidden{display:none}\n.",[1],"no_schecule_action{align-items:center;background-color:#1980fe;border-radius:",[0,48],";color:#fff;display:flex;font-size:",[0,38],";height:",[0,98],";justify-content:center;margin-top:",[0,80],";width:",[0,450],"}\n.",[1],"timeline-tips{color:#999;display:flex;flex:1;font-size:",[0,24],";margin-top:",[0,12],";padding-left:",[0,83],"}\n.",[1],"noschedule-add-content-view{margin-top:",[0,40],";position:relative;width:100%}\n.",[1],"add-content-view{bottom:",[0,40],";position:fixed;width:100%}\n.",[1],"add-view{flex:1}\n.",[1],"add-btn,.",[1],"add-view{display:flex;justify-content:center}\n.",[1],"add-btn{align-items:center;align-self:center;background-color:#1980fe;border-radius:",[0,100],";color:#fff;flex-direction:row;font-size:",[0,26],";height:",[0,80],";width:",[0,248],"}\n.",[1],"add-icon{height:",[0,30],";margin-right:",[0,16],";width:",[0,30],"}\n.",[1],"custom-button-for-compt{height:100%;width:100%;z-index:10}\n.",[1],"only_travel_plan{margin:",[0,36]," ",[0,36]," ",[0,0],"}\n.",[1],"empty-schedule-container{align-items:center;display:flex;flex-direction:column}\n.",[1],"travel-list-container{background-color:#f8f8f8;padding:",[0,40]," ",[0,36]," ",[0,180],"}\n.",[1],"empty-space{height:",[0,180],"}\n.",[1],"concern-train-view{bottom:",[0,40],";left:",[0,0],";position:fixed;right:",[0,0],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/schedule/index/index.wxss:1:110)",{path:"./pages/schedule/index/index.wxss"});
}