$gwx65_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_33 || [];
function gz$gwx65_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'stopTouchMove']],[1,'onTouchMove'],[1,'']])
Z([3,'sticky-component-wrapper'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'wrapperHeight']],[1,0]],[[2,'+'],[[2,'+'],[1,'height: '],[[7],[3,'wrapperHeight']]],[1,'px;']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_33=true;
var x=['./waimai-mt/components/wm-sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_33_1()
var bER=_mz(z,'view',['catchtouchmove',0,'class',1,'style',1],[],e,s,gg)
var oFR=_n('slot')
_(bER,oFR)
_(r,bER)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/wm-sticky/index.wxml'] = [$gwx65_XC_33, './waimai-mt/components/wm-sticky/index.wxml'];else __wxAppCode__['waimai-mt/components/wm-sticky/index.wxml'] = $gwx65_XC_33( './waimai-mt/components/wm-sticky/index.wxml' );
	;__wxRoute = "waimai-mt/components/wm-sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/wm-sticky/index.js";define("waimai-mt/components/wm-sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../mt-app-adaptor.js").Component,e=require("../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../npm/babel/runtime7_2_0/regenerator/index.js")),i=require("../../pages/index/constants.js"),r=require("./index.outlet.js"),a=r.onScroll,s=r.offScroll,n=require("./is-sticky-available.js"),o=require("../../utils/get-page-url.js"),c=require("../recycle-list/utils/transformRpx.js").transformRpx,u=require("../../utils/throttle.js");t({properties:{top:{type:Number,value:0,observer:function(t){this.stickyTop=parseInt(c(t+"rpx"),10)+1}},resetHeight:{type:Boolean,value:!1,observer:function(t){0===this.stickyStatusV2&&t?this.setData({wrapperHeight:this.data.wrapperHeight+parseInt(c("80rpx"),10)}):this.setData({wrapperHeight:0})}},forceDock:{type:Boolean,value:!1,observer:function(t){var e=this;if(t&&this.data.wrapperHeight<-1){var i=this.createSelectorQuery();i.select(".sticky-component-wrapper").boundingClientRect(),i.exec((function(t){t&&t[0]&&t[0].height&&e.setData({wrapperHeight:t[0].height})}))}}},stopTouchMove:{type:Boolean,default:!0},gray:{type:Boolean,value:!1},graystring:{type:String,value:"filter: grayscale(1);"},moduleListHeader:{type:Object,value:{},observer:function(t){if(t){var e=t[0],i=this.hasMoreSlot(t),r=!1;if(e&&e.string_data){var a=JSON.parse(e.string_data).fast_activity_filter_groups;(a&&a.items?a.items:[])<=3&&(r=!0)}r&&!i&&this.setData({wrapperHeight:0,hideContent:!0})}}}},data:{wrapperHeight:-1,dock:!1,hideContent:!1},stickyTop:0,stickyStatus:0,stickyStatusV2:1,attached:function(){this.pageName=o()},ready:function(){var t,i,r,s,o,c=this;return e.default.async((function(p){for(;;)switch(p.prev=p.next){case 0:return t=this.stickyTop,(i=this.createSelectorQuery()).select(".sticky-component-wrapper").boundingClientRect(),r=u((function(){i.exec((function(e){if(!c.hasHandleSticky&&c.handleSticky(),e[0]&&e[0].top){var i=e[0].top,r=e[0].height;if(void 0===i)return;var a=c.data,s=a.dock,n=a.hideContent;n&&(r=n?0:r),Date.now(),s&&i>t?(c.triggerEvent("setStickyStatus",!1),c.stickyStatusV2=1,!c.stickyAvailable&&c.setData({dock:!1},(function(){}))):!s&&i<=t&&(c.triggerEvent("setStickyStatus",!0),c.stickyStatusV2=0,!c.stickyAvailable&&c.setData({dock:!0,wrapperHeight:r},(function(){})))}}))}),10),s=u((function(){i.exec((function(e){if(e[0]&&e[0].top){var i=e[0].top;if(void 0===i)return;if(i>t&&!c.stickyStatus)return c.stickyStatus=1,void c.triggerEvent("setStickyStatus",!1);i<=t&&c.stickyStatus&&(c.stickyStatus=0,c.triggerEvent("setStickyStatus",!0))}}))}),10),p.next=7,e.default.awrap(n());case 7:o=p.sent,this.scrollListener=a(o?s:r,this.pageName);case 9:case"end":return p.stop()}}),null,this)},detached:function(){this.scrollListener&&s(this.scrollListener,this.pageName)},methods:{onTouchMove:function(){},handleSticky:function(){var t=this;try{top&&n().then((function(e){t.stickyAvailable=e,t.hasHandleSticky=!0}))}catch(t){}},hasMoreSlot:function(t){var e=t.filter((function(t){return t.template_id===i.COUPON_FILTER_TEMPLATE_ID}));return!!(e&&e.length>0&&e[0].string_data)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/wm-sticky/index.js'});require("waimai-mt/components/wm-sticky/index.js");