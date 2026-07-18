$gwx12_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_5 || [];
function gz$gwx12_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mychart-player-pie'])
Z([[7],[3,'ecPlayer']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_5=true;
var x=['./statistics/pages/tourData/tourData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_5_1()
var tCD=_mz(z,'ec-canvas',['canvasId',0,'ec',1,'id',1],[],e,s,gg)
_(r,tCD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['statistics/pages/tourData/tourData.wxml'] = [$gwx12_XC_5, './statistics/pages/tourData/tourData.wxml'];else __wxAppCode__['statistics/pages/tourData/tourData.wxml'] = $gwx12_XC_5( './statistics/pages/tourData/tourData.wxml' );
	;__wxRoute = "statistics/pages/tourData/tourData";__wxRouteBegin = true;__wxAppCurrentFile__="statistics/pages/tourData/tourData.js";define("statistics/pages/tourData/tourData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,a){if(!a&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var n=e(a);if(n&&n.has(t))return n.get(t);var r={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var l=i?Object.getOwnPropertyDescriptor(t,o):null;l&&(l.get||l.set)?Object.defineProperty(r,o,l):r[o]=t[o]}r.default=t,n&&n.set(t,r);return r}(require("../../utils/ec-canvas/echarts"));function e(t){if("function"!=typeof WeakMap)return null;var a=new WeakMap,n=new WeakMap;return(e=function(t){return t?n:a})(t)}var a=require("../../../utils/util"),n=getApp(),r=["#5DA9FF","#FCDA78","#dc3023"];Page({data:{ecPlayer:{lazyLoad:!0},options:null,playerChart:null,tourInfo:{}},init:function(){var e=this;this.ecPlayerComponent.init((function(a,n,r,i){var o=t.init(a,null,{width:n,height:r,devicePixelRatio:i});return e.playerChart=o,e.getPlayerData(),o}))},getPlayerData:function(){var t=this,e={id:this.options.tournamentId};a.requestGet(n.globalData.url+"ywh-statistical/api/sysstatisticsreport/getTournamentInfoReportById",e,(function(e){400==e.data.code||e.data.data&&(t.setData({tourInfo:e.data.data}),function(t,e){var a=[{value:e.PLAYER_MALE_COUNT||0,name:"男"},{value:e.PLAYER_FEMALE_COUNT||0,name:"女"},{value:e.NO_SEX||0,name:"性别不明"}],n={backgroundColor:"#ffffff",legend:{type:"plain",orient:"vertical",left:"center",bottom:"5%",width:300,itemGap:20,itemWidth:10,itemHeight:10,formatter:function(t,e){for(var n=0,r=(e=0,0);r<a.length;r++)n+=a[r].value,t==a[r].name&&(e=a[r].value);return t+"："+e+"人\t\t"+(e/n*100).toFixed(0)+"%"},textStyle:{rich:{a:{width:90}}}},title:{text:"{a|全部人数}\n{c|"+((e.PLAYER_MALE_COUNT?e.PLAYER_MALE_COUNT:0)+(e.PLAYER_FEMALE_COUNT?e.PLAYER_FEMALE_COUNT:0)+(e.NO_SEX?e.NO_SEX:0))+"人}",x:"center",y:"center",textStyle:{rich:{a:{fontSize:20,color:"#202020"},c:{fontSize:28,color:"#202020",padding:[20,0],fontWeight:"600"}}}},series:[{name:"参赛人数统计",type:"pie",radius:["50%","70%"],avoidLabelOverlap:!1,color:r,label:{show:!1,position:"center"},labelLine:{show:!1},data:a}]};t.setOption(n)}(t.playerChart,e.data.data))}))},onLoad:function(t){this.options=t},onReady:function(){this.ecPlayerComponent=this.selectComponent("#mychart-player-pie"),this.init()}});
},{isPage:true,isComponent:true,currentFile:'statistics/pages/tourData/tourData.js'});require("statistics/pages/tourData/tourData.js");