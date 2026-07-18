$gwx49_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_3 || [];
function gz$gwx49_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldDisplayBanner']])
Z([3,''])
Z(z[1])
Z([3,'jumpMarketing'])
Z([3,'association-banner'])
Z([3,'false'])
Z([3,'aspectFit'])
Z([[7],[3,'bannerImgLink']])
Z([a,[3,'width:'],[[7],[3,'bannerWidth']],[3,'rpx;height:'],[[7],[3,'bannerHeight']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_3=true;
var x=['./gcpoi/components/association/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_3_1()
var fYB=_v()
_(r,fYB)
if(_oz(z,0,e,s,gg)){fYB.wxVkey=1
var cZB=_mz(z,'image',['binderror',1,'bindload',1,'bindtap',2,'class',3,'lazyLoad',4,'mode',5,'src',6,'style',7],[],e,s,gg)
_(fYB,cZB)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/association/index.wxml'] = [$gwx49_XC_3, './gcpoi/components/association/index.wxml'];else __wxAppCode__['gcpoi/components/association/index.wxml'] = $gwx49_XC_3( './gcpoi/components/association/index.wxml' );
	;__wxRoute = "gcpoi/components/association/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/association/index.js";define("gcpoi/components/association/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../deal-shelf/utils/mp-common-sdk.es.js"),a=(0,t.getLX)().lx,i=(0,t.jumpSdk)(),r=(0,t.getCitySDK)();Component({behaviors:[],properties:{shopId:{type:Number|String,observer:"getData"}},data:{shouldDisplayBanner:!1,bannerImgLink:"",bannerWidth:702,bannerHeight:144,wecomeNavigateLink:""},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{jumpMarketing:function(){if(this.data.wecomeNavigateLink){a.moduleClick("b_gc_nyccpxd9_mc");var e="dp"===t.WEAPP_PLATFORM?"/pages/webview/webview?url=".concat(encodeURIComponent(this.data.wecomeNavigateLink)):"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(this.data.wecomeNavigateLink));i.navigateTo({url:e})}},getData:function(){var i=this;return n(e().mark((function n(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getCityInfo();case 2:o=e.sent,t.requestSdk.wxRequest({url:"https://mapi.dianping.com/mapi/joy/event/noindex/wecome_group_invitation_banner.joy",data:{shopid:i.data.shopId,entrycode:"SHANG_XIANG",cityId:o.id,lat:o.lng,lng:o.lat}}).then((function(e){if(e&&e.data){var n=e.data,t=n.shouldDisplayBanner,r=n.bannerImgLink,o=n.bannerWidth,c=n.bannerHeight,d=n.wecomeNavigateLink;i.setData({shouldDisplayBanner:t,bannerImgLink:r,bannerWidth:o,bannerHeight:c,wecomeNavigateLink:d}),t&&a.moduleView("b_gc_nyccpxd9_mv")}}));case 4:case"end":return e.stop()}}),n)})))()}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/association/index.js'});require("gcpoi/components/association/index.js");