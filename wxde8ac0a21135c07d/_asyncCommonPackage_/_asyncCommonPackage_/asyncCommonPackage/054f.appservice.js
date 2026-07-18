$gwx42_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_2 || [];
function gz$gwx42_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_2=true;
var x=['./asyncCommonPackage/054f.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/054f.wxml'] = [$gwx42_XC_2, './asyncCommonPackage/054f.wxml'];else __wxAppCode__['asyncCommonPackage/054f.wxml'] = $gwx42_XC_2( './asyncCommonPackage/054f.wxml' );
	;__wxRoute = "asyncCommonPackage/054f";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/054f.js";define("asyncCommonPackage/054f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,a=t().yx_req("./1838.js"),i=a(t().yx_req("./8e21.js")),s=a(t().yx_req("./b232.js")),n=t().yx_req("./2ed2.js"),o=require("./24f9.js"),h=t().yx_req("./69aa.js"),d=a(t().yx_req("./fc91.js")),b=(t().yx_req("./b8a1.js")(e),"[tabBackToTop]"),T=[{pagePath:"pages/index/index",text:"首页",iconPath:"https://p0.meituan.net/mpe/b26df05adc976be46dfadf011aeeee7b754.png",selectedIconPath:"https://p0.meituan.net/mpe/61567a55626dc65ddd979ed2c8194ea81913.png"}];(0,o.defineComponent)({properties:{isShow:{type:Boolean,value:!1},tabItem:{type:Object,value:{index:0}},cid:String},data:{},propTypes:{},lifetimes:{attached:function(){this.tabStatus="home",this.onTabItemTapBindThis=this.onTabItemTap.bind(this),s.default.$event.on(h.TAB_ITEM_TAP,this.onTabItemTapBindThis)},detached:function(){this.onTabItemTapBindThis&&s.default.$event.off(h.TAB_ITEM_TAP,this.onTabItemTapBindThis)}},pageLifetimes:{show:function(){var t,e=this;this.data.isShow&&(this.setTabBarItem({text:null==(t=this.getTabItemConfig(!0))?void 0:t.text}),setTimeout((function(){e.tabStatus="backToTop"}),500))},hide:function(){var t;this.data.isShow&&(this.tabStatus="otherTab",this.setTabBarItem({text:null==(t=this.getTabItemConfig(!1))?void 0:t.text}))}},observers:{isShow:function(t){this.tabStatus=t?"backToTop":"home",n.log.info(b+" isShow = "+t+" tabStatus = "+this.tabStatus),this.setTabBarItem(this.getTabItemConfig(t)),t&&s.default.$lxLog.mv("b_youxuan_z014xgkl_mv",{})}},methods:{onTabItemTap:function(t){if(this.data.isShow){var e=Number(t.index);n.log.info(b+" tapIndex = "+e+" tabIndex = "+this.data.tabItem.index+" tabStatus = "+this.tabStatus),e===this.data.tabItem.index&&("otherTab"===this.tabStatus?this.tabStatus="backToTop":(s.default.$lxLog.mc("b_youxuan_z014xgkl_mc",{}),this.triggerEvent("getBackTop")))}},setTabBarItem:function(t){d.default.setTabBarItem((0,i.default)({index:this.data.tabItem.index},t))},getTabItemConfig:function(t){var e=T[this.data.tabItem.index],a=this.data.tabItem,i=a.backToTopIconPath,s=a.selectedIconPath;return{selectedIconPath:t?i||"https://p0.meituan.net/ingee/07fb913ea1423622e6107ac73a7502e54668.png":s||(null==e?void 0:e.selectedIconPath),text:t?"回顶部":null==e?void 0:e.text}}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/054f.js'});require("asyncCommonPackage/054f.js");