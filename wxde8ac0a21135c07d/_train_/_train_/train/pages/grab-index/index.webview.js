$gwx97_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_42 || [];
function gz$gwx97_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'banner'])
Z([3,'https://p0.meituan.net/travelcube/8df419cfa3dea37cfe1874552226383a48748.png'])
Z([3,'grab-container'])
Z([3,'info-card'])
Z([3,'exchangeStationHandler'])
Z([3,'selectStationHandler'])
Z([[7],[3,'stations']])
Z([3,'selectDateHandler'])
Z([3,'出发日期'])
Z([[6],[[7],[3,'setOutDate']],[3,'day']])
Z([3,'selectTrainHandler'])
Z([3,'抢票车次'])
Z([[7],[3,'selectedTrainCodes']])
Z([3,'selectSeatHandler'])
Z([3,'抢票坐席'])
Z([[7],[3,'adultSeatsSelected']])
Z([[7],[3,'studentSeatsSelected']])
Z([3,'next'])
Z(z[18])
Z([3,'下一步'])
Z([[2,'||'],[[7],[3,'grabTicketSuccessRate']],[[7],[3,'endTime']]])
Z([3,'grabticket-info'])
Z([[2,'&&'],[[7],[3,'grabTicketSuccessRate']],[[2,'>'],[[6],[[7],[3,'seatsSelected']],[3,'length']],[1,0]]])
Z([3,'success-rate-container'])
Z([3,' 抢票成功率： '])
Z([3,'success-rate'])
Z([a,[[7],[3,'grabTicketSuccessRate']]])
Z([[2,'&&'],[[7],[3,'endTime']],[[2,'>'],[[6],[[7],[3,'selectedTrainCodes']],[3,'length']],[1,0]]])
Z([3,'end-time'])
Z([a,[3,'抢票至：'],[[7],[3,'endTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_42=true;
var x=['./train/pages/grab-index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_42_1()
var oL7=_n('view')
_rz(z,oL7,'class',0,e,s,gg)
var xM7=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oL7,xM7)
var oN7=_n('view')
_rz(z,oN7,'class',3,e,s,gg)
var fO7=_n('view')
_rz(z,fO7,'class',4,e,s,gg)
var hQ7=_mz(z,'select-station',['bind:exchangeStationHandler',5,'bind:selectStationHandler',1,'stations',2],[],e,s,gg)
_(fO7,hQ7)
var oR7=_mz(z,'item-card',['bind:selectItemHandler',8,'label',1,'list',2],[],e,s,gg)
_(fO7,oR7)
var cS7=_mz(z,'item-card',['bind:selectItemHandler',11,'label',1,'list',2],[],e,s,gg)
_(fO7,cS7)
var oT7=_mz(z,'item-card',['bind:selectItemHandler',14,'label',1,'list',2,'studentList',3],[],e,s,gg)
_(fO7,oT7)
var lU7=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var aV7=_oz(z,20,e,s,gg)
_(lU7,aV7)
_(fO7,lU7)
var cP7=_v()
_(fO7,cP7)
if(_oz(z,21,e,s,gg)){cP7.wxVkey=1
var tW7=_n('view')
_rz(z,tW7,'class',22,e,s,gg)
var eX7=_v()
_(tW7,eX7)
if(_oz(z,23,e,s,gg)){eX7.wxVkey=1
var oZ7=_n('span')
_rz(z,oZ7,'class',24,e,s,gg)
var x17=_oz(z,25,e,s,gg)
_(oZ7,x17)
var o27=_n('span')
_rz(z,o27,'class',26,e,s,gg)
var f37=_oz(z,27,e,s,gg)
_(o27,f37)
_(oZ7,o27)
_(eX7,oZ7)
}
var bY7=_v()
_(tW7,bY7)
if(_oz(z,28,e,s,gg)){bY7.wxVkey=1
var c47=_n('span')
_rz(z,c47,'class',29,e,s,gg)
var h57=_oz(z,30,e,s,gg)
_(c47,h57)
_(bY7,c47)
}
eX7.wxXCkey=1
bY7.wxXCkey=1
_(cP7,tW7)
}
cP7.wxXCkey=1
_(oN7,fO7)
_(oL7,oN7)
_(r,oL7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/index.wxml'] = [$gwx97_XC_42, './train/pages/grab-index/index.wxml'];else __wxAppCode__['train/pages/grab-index/index.wxml'] = $gwx97_XC_42( './train/pages/grab-index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-index/index.wxss'] = setCssToHead([".",[1],"row-space-between{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"page{background:#f5f5f5;height:100%}\n.",[1],"page .",[1],"banner{height:",[0,330],";width:100%}\n.",[1],"page .",[1],"grab-container{position:absolute;top:",[0,240],";width:100%}\n.",[1],"page .",[1],"grab-container .",[1],"info-card{background:#fff;border-radius:",[0,16],";box-shadow:0 ",[0,10]," ",[0,30]," 0 hsla(0,0%,50%,.05);margin:0 ",[0,16],";padding:",[0,38]," ",[0,50]," ",[0,50],"}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"next{background-image:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,8],";color:#fff;font-size:17px;height:",[0,100],";line-height:",[0,100],";margin-top:",[0,50],";text-align:center}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"next:active{opacity:.6}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info{color:#b3b3b3;font-size:",[0,24],";padding-bottom:",[0,24],";padding-top:",[0,30],"}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"success-rate-container{float:left}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"success-rate-container .",[1],"success-rate{color:#ff9a14}\n.",[1],"page .",[1],"grab-container .",[1],"info-card .",[1],"grabticket-info .",[1],"end-time{float:right}\n",],undefined,{path:"./train/pages/grab-index/index.wxss"});
}