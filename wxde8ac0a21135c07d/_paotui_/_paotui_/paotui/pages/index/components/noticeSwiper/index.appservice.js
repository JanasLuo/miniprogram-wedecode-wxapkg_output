$gwx102_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_77 || [];
function gz$gwx102_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'notices']],[3,'length']],[1,0]])
Z([3,'notice-image'])
Z([[7],[3,'iconURL']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_77=true;
var x=['./paotui/pages/index/components/noticeSwiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_77_1()
var b7Y=_v()
_(r,b7Y)
if(_oz(z,0,e,s,gg)){b7Y.wxVkey=1
var o8Y=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(b7Y,o8Y)
}
b7Y.wxXCkey=1
b7Y.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/noticeSwiper/index.wxml'] = [$gwx102_XC_77, './paotui/pages/index/components/noticeSwiper/index.wxml'];else __wxAppCode__['paotui/pages/index/components/noticeSwiper/index.wxml'] = $gwx102_XC_77( './paotui/pages/index/components/noticeSwiper/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/noticeSwiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/noticeSwiper/index.js";define("paotui/pages/index/components/noticeSwiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../modules/customComponent.js"));require("../../../../constants.js");var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(0,e.default)({properties:{notices:{type:Array,value:[]},iconURL:{type:String,value:"https://p0.meituan.net/paotui/ktxso3e8i3.png"},verticalPadding:{type:Number,value:46},isInner:{type:Boolean,value:!1}},observers:{notices:function(){var e=this;this.setData({current:-1},(function(){e.setData({current:0,currentNoticeIndex:0,noticeSwiperHeight:0},(function(){setTimeout((function(){e.getRect()}),200)}))}))}},data:{currentNoticeIndex:0,current:0,noticeSwiperHeight:120},ready:function(){this.getRect()},methods:{changeHandle:function(e){this.setData({currentNoticeIndex:e.detail.current})},getRect:function(){var e,i=(null===(e=t.getSystemInfoSync())||void 0===e?void 0:e.windowWidth)||0,n=this.createSelectorQuery(),r=this.data.verticalPadding,a=this;n.selectAll(".current-item").boundingClientRect((function(e){if(e.length>0&&i){var t=e.map((function(e){return e.height})),n=Math.floor(750/i*Math.max.apply(Math,t))+r;a.setData({noticeSwiperHeight:n})}})).exec()}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/noticeSwiper/index.js'});require("paotui/pages/index/components/noticeSwiper/index.js");