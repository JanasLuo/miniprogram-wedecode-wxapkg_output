$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'toastShow']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'] = [$gwx21_XC_2, './pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'];else __wxAppCode__['pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml'] = $gwx21_XC_2( './pages/pay_second/done/components/done-buyfirst-toast/done-toast.wxml' );
	;__wxRoute = "pages/pay_second/done/components/done-buyfirst-toast/done-toast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/done-buyfirst-toast/done-toast.js";define("pages/pay_second/done/components/done-buyfirst-toast/done-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component"),a=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/report")),e=require("../../ptags");new t.JDComponent({properties:{rewardResult:{type:Object,value:{jumpOutLink:"",jumpOutHint:"",discount:"",type:"",rewardIdent:""},observer:function(){this.toastShow()}}},data:{toastShow:!1,isClick:!1,timer:3,btnText:"去领取",Time:""},attached:function(){this.toastShow()},methods:{toastShow:function(){console.log(this.data.rewardResult,this.data.rewardResult.jumpOutLink,"this.data.rewardResult.discount");var t=this.data.rewardResult;1==t.rewardIdent&&t.discount&&(this.setData({toastShow:!0}),a.addPtagExposure(e.PtagConstants.REWARD_IDENT_EXPOSURE),1==this.data.toastShow&&this.countDown())},jumpUrlClick:function(){a.addPtag(e.PtagConstants.REWARD_IDENT_CLICK),this.setData({isClick:!0}),this.jumpUrl()},jumpUrl:function(){var t=this.data.rewardResult.jumpOutLink;this.$goto("/pages/h5/index",{url:t},"navigateTo"),this.setData({toastShow:!1})},onClickClose:function(){this.setData({toastShow:!1}),clearInterval(this.data.Time),this.triggerEvent("onClickClose",this.data.toastShow)},countDown:function(){var t=this,a=this.data.timer;this.data.Time=setTimeout(function(){t.setData({timer:a-1}),t.countDown()},1e3),0==a&&0==this.data.isClick&&(clearInterval(this.data.Time),this.jumpUrl())}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/done-buyfirst-toast/done-toast.js'});require("pages/pay_second/done/components/done-buyfirst-toast/done-toast.js");