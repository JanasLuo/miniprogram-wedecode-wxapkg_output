$gwx12_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_1 || [];
function gz$gwx12_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mychart-player-pie'])
Z([[7],[3,'ecPlayer']])
Z(z[0])
Z([3,'mychart-year-player-bar'])
Z([[7],[3,'ecYearPlayer']])
Z(z[3])
Z([3,'#mychart-match-bar'])
Z([[7],[3,'ecMatchComponent']])
Z([3,'mychart-match-bar'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_1=true;
var x=['./statistics/pages/partnerData/partnerData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_1_1()
var hG=_mz(z,'ec-canvas',['canvasId',0,'ec',1,'id',1],[],e,s,gg)
_(r,hG)
var oH=_mz(z,'ec-canvas',['canvasId',3,'ec',1,'id',2],[],e,s,gg)
_(r,oH)
var cI=_mz(z,'ec-canvas',['canvasId',6,'ec',1,'id',2],[],e,s,gg)
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['statistics/pages/partnerData/partnerData.wxml'] = [$gwx12_XC_1, './statistics/pages/partnerData/partnerData.wxml'];else __wxAppCode__['statistics/pages/partnerData/partnerData.wxml'] = $gwx12_XC_1( './statistics/pages/partnerData/partnerData.wxml' );
	;__wxRoute = "statistics/pages/partnerData/partnerData";__wxRouteBegin = true;__wxAppCurrentFile__="statistics/pages/partnerData/partnerData.js";define("statistics/pages/partnerData/partnerData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var i=a(e);if(i&&i.has(t))return i.get(t);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var l=n?Object.getOwnPropertyDescriptor(t,o):null;l&&(l.get||l.set)?Object.defineProperty(r,o,l):r[o]=t[o]}r.default=t,i&&i.set(t,r);return r}(require("../../utils/ec-canvas/echarts"));function a(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,i=new WeakMap;return(a=function(t){return t?i:e})(t)}var e=require("../../../utils/util"),i=getApp(),r=["#5DA9FF","#FCDA78"];Page({data:{ecPlayer:{lazyLoad:!0},ecYearPlayer:{lazyLoad:!0},ecMatch:{lazyLoad:!0},options:null,playerChart:null,yearPlayerChart:null,matchChart:null,playerInfo:{},winnerTop:[],attendTop:[]},init:function(){var a=this;this.ecPlayerComponent.init((function(e,i,r,n){var o=t.init(e,null,{width:i,height:r,devicePixelRatio:n});return a.playerChart=o,a.getPlayerData(),o})),this.ecYearPlayerComponent.init((function(e,i,r,n){var o=t.init(e,null,{width:i,height:r,devicePixelRatio:n});return a.yearPlayerChart=o,a.getYearPlayerData(),o})),this.ecMatchComponent.init((function(e,i,r,n){var o=t.init(e,null,{width:i,height:r,devicePixelRatio:n});return a.matchChart=o,a.getMatchData(),o}))},getPlayerData:function(){var t=this,a={id:this.options.partnerId};e.requestGet(i.globalData.url+"ywh-statistical/api/sysstatisticsreport/getParInfoReportById",a,(function(a){400==a.data.code||a.data.data&&(t.setData({playerInfo:a.data.data}),function(t,a){var e=[{value:a.PLAYER_MALE_COUNT||0,name:"男"},{value:a.PLAYER_FEMALE_COUNT||0,name:"女"}],i={backgroundColor:"#ffffff",legend:{type:"plain",orient:"vertical",left:"center",bottom:"0",width:200,itemGap:10,itemWidth:8,itemHeight:8,formatter:function(t,a){for(var i=0,r=(a=0,0);r<e.length;r++)i+=e[r].value,t==e[r].name&&(a=e[r].value);return t+"："+a+"人\t\t"+(a/i*100).toFixed(0)+"%"},textStyle:{rich:{a:{width:90}}}},title:{text:"{a|全部人数}\n{c|"+((a.PLAYER_MALE_COUNT?a.PLAYER_MALE_COUNT:0)+(a.PLAYER_FEMALE_COUNT?a.PLAYER_FEMALE_COUNT:0))+"人}",x:"center",y:"center",textStyle:{rich:{a:{fontSize:16,color:"#202020"},c:{fontSize:20,color:"#202020",padding:[10,0],fontWeight:"600"}}}},grid:{left:20,right:20,bottom:0,top:0,containLabel:!0},series:[{name:"参赛人数统计",type:"pie",radius:["40%","60%"],avoidLabelOverlap:!1,color:r,label:{show:!1,position:"center"},labelLine:{show:!1},data:e}]};t.setOption(i)}(t.playerChart,a.data.data))}))},getYearPlayerData:function(){var t=this,a={id:this.options.partnerId};e.requestGet(i.globalData.url+"ywh-statistical/api/sysstatisticsreport/getParInfoPlayerReportById",a,(function(a){400==a.data.code||a.data.data&&function(t,a){var e=a.dates||[],i=a.playerCounts||[],n=[],o=[];i.map((function(t){n.push(t.maleCount),o.push(t.femaleCount)}));var l={tooltip:{trigger:"axis",axisPointer:{type:"shadow"},confine:!0},legend:{data:["男","女"],left:"10%",itemGap:20,itemWidth:10,itemHeight:10},grid:{left:20,right:20,bottom:0,top:40,containLabel:!0},xAxis:[{type:"value",axisLine:{lineStyle:{color:"#999"}},axisLabel:{color:"#666"}}],yAxis:[{type:"category",axisTick:{show:!1},data:e,axisLine:{lineStyle:{color:"#999"}},axisLabel:{color:"#666"}}],series:[{name:"男",type:"bar",stack:"总量",label:{normal:{show:!1}},color:r,data:n,itemStyle:{normal:{color:"#5DA9FF"}},barWidth:20},{name:"女",type:"bar",stack:"总量",label:{normal:{show:!1}},data:o,itemStyle:{normal:{color:"#FCDA78"}}}]};t.setOption(l)}(t.yearPlayerChart,a.data.data)}))},getMatchData:function(){var t=this,a={id:this.options.partnerId};e.requestGet(i.globalData.url+"ywh-statistical/api/sysstatisticsreport/getParInfoMatchReportById",a,(function(a){400==a.data.code||a.data.data&&function(t,a){var e=a.dates||[],i=a.matchCounts||[],r=[],n=[],o=[];i.map((function(t){r.push(t.gameCount),n.push(t.matchCount),o.push(t.setCount)}));var l={legend:{data:["总比赛场次","局数","盘数"],left:"10%",itemGap:20,itemWidth:10,itemHeight:10},grid:{left:20,right:20,bottom:0,top:40,containLabel:!0},xAxis:[{type:"category",axisTick:{show:!1},data:e}],yAxis:[{type:"value"}],series:[{name:"总比赛场次",type:"bar",barGap:0,data:n,itemStyle:{normal:{color:"#FF858A"}}},{name:"局数",type:"bar",data:r,itemStyle:{normal:{color:"#FCDA78"}}},{name:"盘数",type:"bar",data:o,itemStyle:{normal:{color:"#5DA9FF"}}}]};t.setOption(l)}(t.matchChart,a.data.data)}))},getWinnerTopData:function(){var t=this,a={id:this.options.partnerId};e.requestGet(i.globalData.url+"ywh-statistical/api/sysstatisticsreport/getWinnerTop",a,(function(a){400==a.data.code||a.data.data&&t.setData({winnerTop:a.data.data})}))},getAttendTopData:function(){var t=this,a={id:this.options.partnerId};e.requestGet(i.globalData.url+"ywh-statistical/api/sysstatisticsreport/getAttendTop",a,(function(a){400==a.data.code||a.data.data&&t.setData({attendTop:a.data.data})}))},onLoad:function(t){this.options=t,this.getWinnerTopData(),this.getAttendTopData()},onReady:function(){this.ecPlayerComponent=this.selectComponent("#mychart-player-pie"),this.ecYearPlayerComponent=this.selectComponent("#mychart-year-player-bar"),this.ecMatchComponent=this.selectComponent("#mychart-match-bar"),this.init()}});
},{isPage:true,isComponent:true,currentFile:'statistics/pages/partnerData/partnerData.js'});require("statistics/pages/partnerData/partnerData.js");