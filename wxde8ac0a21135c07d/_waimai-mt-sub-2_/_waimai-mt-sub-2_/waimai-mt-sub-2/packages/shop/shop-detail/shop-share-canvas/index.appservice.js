$gwx67_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_68 || [];
function gz$gwx67_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shareCanvasConfig']],[3,'show']])
Z([3,'setShareImgUrl'])
Z([[7],[3,'shareCanvasConfig']])
Z([[7],[3,'pageName']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_68=true;
var x=['./waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_68_1()
var f7GB=_v()
_(r,f7GB)
if(_oz(z,0,e,s,gg)){f7GB.wxVkey=1
var c8GB=_mz(z,'share-canvas',['bindtempfile',1,'config',1,'pageName',2],[],e,s,gg)
_(f7GB,c8GB)
}
f7GB.wxXCkey=1
f7GB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.wxml'] = [$gwx67_XC_68, './waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.wxml'] = $gwx67_XC_68( './waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.js";define("waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../waimai-mt/mt-app-adaptor.js").Component,e=require("../../../../../waimai-mt/constants.js").SHARE_MESSAGES_RESTAURANT,i=require("../../../../../waimai-mt/utils/random-item.js");t({properties:{poiInfo:{type:Object,observer:function(t,e){t&&!e&&this.setShareCanvasData(t)}},pageName:{type:String}},methods:{getTopLabel:function(t){void 0===t&&(t={});var e=(t.poi_label_new||{}).labels||[],i=e.findIndex((function(t){return 9===t.label_type&&t.label_text}));return-1===i&&(i=e.findIndex((function(t){return 1===t.label_type&&t.label_text}))),-1===i&&(i=e.findIndex((function(t){return 11===t.label_type&&t.label_text}))),i>-1?{type:e[i].label_type,text:e[i].label_text}:null},setShareCanvasData:function(t){void 0===t&&(t={});var e=t,i=e.wm_poi_score,a=e.discounts2,n=this.getTopLabel(t),r=n?n.text:"",o=(a||[]).findIndex((function(t){return 2===t.id&&t.info})),s=o>-1?a[o].info:"",l=this.getPicImageUrl();0!==i||r||s?this.setData({shareCanvasConfig:{show:!0,pic_url:l,score:i,top_txt:r,bottom_txt:s}}):this.triggerEvent("shareInfo",{title:this.getTitle(),desc:this.onShareAppDesc(),imageUrl:l})},setShareImgUrl:function(t){this.triggerEvent("shareInfo",{title:this.getTitle(),desc:this.onShareAppDesc(),imageUrl:t.detail.path||this.getPicImageUrl()})},onShareAppDesc:function(){try{var t=this.data.poiInfo.name;return i(e).replace(/å/g,t)}catch(t){}return""},getPicImageUrl:function(){var t=this.data.poiInfo.pic_url;return(void 0===t?"https://p0.meituan.net/travelcube/f722637dc1686b4cdc27a9614d84863c52486.png":t).split("@")[0]+"@420w_340h_1e_1c_1l"},getTitle:function(){var t=this.data.poiInfo.name,e=void 0===t?"美团外卖，送啥都快":t;return e.length>10?e.substr(0,10)+"...":e}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.js'});require("waimai-mt-sub-2/packages/shop/shop-detail/shop-share-canvas/index.js");