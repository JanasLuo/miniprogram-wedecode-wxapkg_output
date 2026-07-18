$gwx56_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_106 || [];
function gz$gwx56_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'kingkong-scroller-wrapper'])
Z([3,'bindScroll'])
Z([1,true])
Z([3,'scrollview'])
Z([[7],[3,'scrollLeft']])
Z(z[2])
Z([[2,'==='],[[7],[3,'direction']],[1,'horizontal']])
Z([[2,'==='],[[7],[3,'direction']],[1,'vertical']])
Z([[7],[3,'showKingkongbar']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_106=true;
var x=['./shangou/pages/index/components/kingkong/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_106_1()
var oZFB=_n('view')
_rz(z,oZFB,'class',0,e,s,gg)
var c2FB=_mz(z,'scroll-view',['bindscroll',1,'enhanced',1,'id',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'scrollY',6],[],e,s,gg)
var h3FB=_n('slot')
_(c2FB,h3FB)
_(oZFB,c2FB)
var f1FB=_v()
_(oZFB,f1FB)
if(_oz(z,8,e,s,gg)){f1FB.wxVkey=1
}
f1FB.wxXCkey=1
_(r,oZFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/index/components/kingkong/index.wxml'] = [$gwx56_XC_106, './shangou/pages/index/components/kingkong/index.wxml'];else __wxAppCode__['shangou/pages/index/components/kingkong/index.wxml'] = $gwx56_XC_106( './shangou/pages/index/components/kingkong/index.wxml' );
	;__wxRoute = "shangou/pages/index/components/kingkong/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/pages/index/components/kingkong/index.js";define("shangou/pages/index/components/kingkong/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../app.js"));var t=require("../../index-container-utils.js"),e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});Component({properties:{direction:{type:String,value:"horizontal"},endViewStyle:{type:String,value:""},kingkongStyle:{type:String,value:""},kingkongbarWidth:{type:Number,value:0},kingkongbarHeight:{type:Number,value:0},kingkongLeft:{type:Number,value:10},kingkongRight:{type:Number,value:10},kingkongWidth:{type:Number,value:0,observer:function(t){this.calcBar(t)}},showKingkongbar:{type:Boolean,value:!1},kingkongbarColor:{type:String,value:""},kingkongbarMarginBottom:{type:Number,value:0},firstKingkongAni:{type:Boolean,value:!1},isLongKingkongEnd:{type:Boolean,value:!1}},data:{kingkongList:[],barWidth:0,slideLeft:0,slideRatio:0,totalWidth:0,scrollLeft:0},ready:function(){try{if((0,t.isNeedKingkongAni)()){var e=this.createSelectorQuery(),i=e&&e.select("#scrollview"),a=i&&i.node();a&&a.exec((function(t){var e=t&&t[0]&&t[0].node;e&&e.scrollTo({left:80,duration:680,animated:!0}),setTimeout((function(){e&&e.scrollTo({left:0,duration:680,animated:!0})}),700)}))}var n=getCurrentPages()||[],o=n[n.length-1]||{};"index"===o.pageName&&o.getSortTop()}catch(t){}},methods:{calcBar:function(t){var i=2*(t-this.data.kingkongLeft-this.data.kingkongRight),a=e.getSystemInfoSync().windowWidth,n=2*this.data.kingkongbarWidth,o="vertical"!==this.data.direction?n/i*(750/a):n/616*(750/a);this.setData({barWidth:750/i*n,totalWidth:t+this.data.kingkongLeft+this.data.kingkongRight-8,slideRatio:o})},bindScroll:function(t){"vertical"!==this.data.direction?this.setData({slideLeft:t.detail.scrollLeft*this.data.slideRatio}):this.setData({slideLeft:t.detail.scrollTop*this.data.slideRatio})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/pages/index/components/kingkong/index.js'});require("shangou/pages/index/components/kingkong/index.js");