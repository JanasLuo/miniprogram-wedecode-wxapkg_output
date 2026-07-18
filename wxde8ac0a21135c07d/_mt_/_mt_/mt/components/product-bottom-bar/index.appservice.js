$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'buttonData']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./mt/components/product-bottom-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var xS1=_v()
_(r,xS1)
if(_oz(z,0,e,s,gg)){xS1.wxVkey=1
}
var oT1=_v()
_(r,oT1)
if(_oz(z,1,e,s,gg)){oT1.wxVkey=1
}
xS1.wxXCkey=1
oT1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/product-bottom-bar/index.wxml'] = [$gwx16_XC_38, './mt/components/product-bottom-bar/index.wxml'];else __wxAppCode__['mt/components/product-bottom-bar/index.wxml'] = $gwx16_XC_38( './mt/components/product-bottom-bar/index.wxml' );
	;__wxRoute = "mt/components/product-bottom-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/product-bottom-bar/index.js";define("mt/components/product-bottom-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/slicedToArray"),a=t(require("../../../utils/util.js")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../npm/@analytics/wechat-sdk/lib/index.js");Component({properties:{shopId:{type:Number,observer:"initComponent"}},data:{buttonData:null,token:"",isIpx:a.default.isIphoneX()},methods:{initComponent:function(t,a){var n=this;if(t||t!==a){this.setData({buttonData:null});var r="";getApp&&getApp().globalData&&getApp().globalData.token&&(r=getApp().globalData.token),this.setData({token:r});var p={url:"https://mapi.meituan.com/dzgm/shopview/toolbar.bin",data:{shopId:this.data.shopId},header:{token:r,isMicroMessenger:!0,appName:"meituan"},success:function(t){if(t&&t.data&&t.data.commonToolbarViewType){var a=t.data.commonToolbarViewType.rightBarViews;if(a&&a.length){var i=e(a,1)[0],r=i.jumpUrl,p=i.title;r&&p&&(n.setData({buttonData:{jumpUrl:r,title:p}}),o.moduleView("b_le0lfx7w",{poi_id:n.data.shopId}))}}}};i.request(p)}},onButtonClick:function(){var t={url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(this.data.buttonData.jumpUrl))};o.moduleClick("b_rjkwk6lq",{poi_id:this.data.shopId}),i.navigateTo(t)}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/product-bottom-bar/index.js'});require("mt/components/product-bottom-bar/index.js");