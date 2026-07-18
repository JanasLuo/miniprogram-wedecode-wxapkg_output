$gwx12_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_0 || [];
function gz$gwx12_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-container'])
Z([3,'mychart-year-integral-line'])
Z([[7],[3,'ecYearIntegralComponent']])
Z(z[1])
Z([[2,'!'],[[7],[3,'isPlus']]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'options']],[3,'isSingle']]],[[2,'=='],[[6],[[7],[3,'options']],[3,'isSingle']],[1,'false']]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_0=true;
var x=['./statistics/pages/chartView/chartView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var fE=_mz(z,'ec-canvas',['canvasId',1,'ec',1,'id',2],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['statistics/pages/chartView/chartView.wxml'] = [$gwx12_XC_0, './statistics/pages/chartView/chartView.wxml'];else __wxAppCode__['statistics/pages/chartView/chartView.wxml'] = $gwx12_XC_0( './statistics/pages/chartView/chartView.wxml' );
	;__wxRoute = "statistics/pages/chartView/chartView";__wxRouteBegin = true;__wxAppCurrentFile__="statistics/pages/chartView/chartView.js";define("statistics/pages/chartView/chartView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=(t=require("../../../utils/fdUtil"))&&t.__esModule?t:{default:t},e=function(t,a){if(!a&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var e=i(a);if(e&&e.has(t))return e.get(t);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var s=r?Object.getOwnPropertyDescriptor(t,o):null;s&&(s.get||s.set)?Object.defineProperty(n,o,s):n[o]=t[o]}n.default=t,e&&e.set(t,n);return n}(require("../../utils/ec-canvas/echarts"));function i(t){if("function"!=typeof WeakMap)return null;var a=new WeakMap,e=new WeakMap;return(i=function(t){return t?e:a})(t)}var n=require("../../../utils/util"),r=getApp();function o(t,a,e){var i=a.week||[],n=a.pointRanking||[],r={color:"#2AB08B",tooltip:{trigger:"axis",axisPointer:{type:"shadow"},formatter:function(t){var a="";return t.forEach((function(t){a=1==e?"第"+t.name+"周\n排名："+t.value:"第"+t.name+"周\n积分："+t.value})),a}},grid:{left:20,right:20,bottom:0,top:40,containLabel:!0},xAxis:{type:"category",data:i,name:"周",nameLocation:"end",nameTextStyle:{color:"#6c6c6c",fontWeight:500,fontSize:12,align:"right"}},yAxis:{type:"value",name:1==e?"排名":"积分",nameLocation:1==e?"start":"end",nameTextStyle:{color:"#6c6c6c",fontWeight:500,fontSize:12,align:"right"},inverse:1==e},series:[{data:n,type:"line",smooth:!0}]};t.setOption(r)}Page({data:{options:null,yearIntegralChart:null,isPlus:!0,currentTab:1,isSelAllDate:!0,startDate1:"2000-01-01",endDate1:"2100-12-31",currentDate:"2024-05-06",endDate2:"2100-12-31",dateShow1:"开始日期",dateShow2:"结束日期"},selDate:function(t){this.setData({isSelAllDate:!1});var a=t.currentTarget.dataset.type,e=t.detail.value;"start"==a?this.setData({dateShow1:e,dateShow2:"结束日期"}):(this.setData({dateShow2:e}),this.init())},allDateBtnAction:function(){this.data.isSelAllDate||(this.setData({isSelAllDate:!0,dateShow1:"开始日期",dateShow2:"结束日期"}),this.init())},notStartDate:function(){a.default.showFaileAction("请先选择开始日期")},switchTab:function(t){var a=t.currentTarget.dataset.tab;a!=this.data.currentTab&&(this.setData({currentTab:a}),this.init())},init:function(){var t=this;this.ecYearIntegralComponent.init((function(a,i,n,r){var o=e.init(a,null,{width:i,height:n,devicePixelRatio:r});return t.yearIntegralChart=o,t.getYearPlayerData(t.data.currentTab),o}))},getYearPlayerData:function(t){var e=this,i=this.data.options.type,s=this.data.options.playerId,l=this.data.options.itemType,c=this.data.options.isSingle,u=this.data.dateShow1,d=this.data.dateShow2,h="";h=1==i?"ywh-statistical/api/ctj-ranking/myRanking/"+s+"/"+l+"/"+t:"true"==c?2==i?"ywh-statistical/api/ctj-ranking/ctrRanking/"+s+"/1":"ywh-statistical/api/ctj-ranking/ctrRanking/"+s+"/2":"ywh-statistical/api/ctj-ranking/ctrRanking/"+s+"/"+t,"开始日期"!=u&&"结束日期"!=d&&(h=h+"/"+u+"/"+d),console.log("打印一下链接---\x3e>>",h),n.requestGet(r.globalData.url+h,{},(function(n){if(200==n.data.code){if(!n.data)return void a.default.showFaileAction("暂无相关数据");if(0==n.data.data.week.length)return void a.default.showFaileAction("暂无相关数据");var r={};r.week=n.data.data.week,r.pointRanking=1==i?1==t?n.data.data.ranking:n.data.data.pointRanking:n.data.data.point,200==n.data.code?o(e.yearIntegralChart,r,1==i?1==t?i:4:i):a.default.showFaileAction(n.data.msg)}else console.log("res.data.msg",n.data.msg),e.setData({msg:n.data.msg,isPlus:!1}),a.default.showFaileAction(n.data.msg)}))},gotoUserCenter:function(){wx.switchTab({url:"/pages/My/My"})},onLoad:function(t){this.setData({options:t}),wx.setNavigationBarTitle({title:1==t.type?"CTJ积分排名变化曲线":"CTR积分变化曲线"})},onReady:function(){this.ecYearIntegralComponent=this.selectComponent("#mychart-year-integral-line"),this.init()}});
},{isPage:true,isComponent:true,currentFile:'statistics/pages/chartView/chartView.js'});require("statistics/pages/chartView/chartView.js");