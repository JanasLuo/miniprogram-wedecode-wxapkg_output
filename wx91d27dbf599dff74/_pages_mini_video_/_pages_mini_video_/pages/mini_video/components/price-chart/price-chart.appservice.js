$gwx64_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_8 || [];
function gz$gwx64_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'chart_data'])
Z([[6],[[7],[3,'floorData']],[3,'min']])
Z([[6],[[7],[3,'floorData']],[3,'max']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_8=true;
var x=['./pages/mini_video/components/price-chart/price-chart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_8_1()
var cAB=_n('view')
_rz(z,cAB,'class',0,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,1,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,2,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/price-chart/price-chart.wxml'] = [$gwx64_XC_8, './pages/mini_video/components/price-chart/price-chart.wxml'];else __wxAppCode__['pages/mini_video/components/price-chart/price-chart.wxml'] = $gwx64_XC_8( './pages/mini_video/components/price-chart/price-chart.wxml' );
	;__wxRoute = "pages/mini_video/components/price-chart/price-chart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/price-chart/price-chart.js";define("pages/mini_video/components/price-chart/price-chart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/report.js")),r=require("../../common/js/plugin/wxcharts.js"),o=null;new e.JDComponent({properties:{floorData:{type:Object,value:{}},item:{type:Object,value:{}},priceLabel:{type:String,value:""},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""},source_rd:{type:String,value:""}},behaviors:[t.default],data:{},observers:{floorData:function(e){var t=this;this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({bottom:0}).observe(".chart",function(r){var o=t.properties.item;e&&Object.keys(e).length&&(t.createChart(e),t.report({item:o,ptag:"138567.109.17"},1))})}},detached:function(){},attached:function(){},methods:{createChart:function(e){var t=e.min,i=e.max,a=e.dateList,n=e.priceList,s=this.properties.priceLabel,l=Math.floor(.936*getApp().systemInfo.windowWidth),c=Math.floor(170/750*getApp().systemInfo.windowWidth);this.setData({height:c,width:l}),a.length&&n.length&&(o=new r({Id:"#chart",type:"line",animation:!1,enableScroll:!1,background:"#FFF8FA",dataLabel:!1,legend:!1,dataPointShape:!1,categories:a,xAxis:{gridColor:"#FFF8FA",fontColor:"#808080"},series:[{data:n,color:"#F2150C",format:function(e){return console.log("val",e),e.toFixed(2)}}],yAxis:{min:t,max:i,gridColor:"#FFDEE7",fontColor:"#808080",format:function(e){return s+e.toFixed(2)}},extra:{lineStyle:"curve"},width:l,height:c},this))}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/price-chart/price-chart.js'});require("pages/mini_video/components/price-chart/price-chart.js");