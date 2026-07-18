$gwx_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_83 || [];
function gz$gwx_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isInterRemoveFollowPop']])
Z([[7],[3,'bbsInfo']])
Z([3,'setRemoveFollowState'])
Z([[7],[3,'safeArea']])
Z([[7],[3,'cancelFollowPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_83=true;
var x=['./pages/club/component/channel-component/channel-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_83_1()
var tOT=_v()
_(r,tOT)
if(_oz(z,0,e,s,gg)){tOT.wxVkey=1
var ePT=_mz(z,'remove-follow',['bbsInfo',1,'bind:clubFollowState',1,'safeArea',2,'show',3],[],e,s,gg)
_(tOT,ePT)
}
tOT.wxXCkey=1
tOT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/channel-component/channel-detail/index.wxml'] = [$gwx_XC_83, './pages/club/component/channel-component/channel-detail/index.wxml'];else __wxAppCode__['pages/club/component/channel-component/channel-detail/index.wxml'] = $gwx_XC_83( './pages/club/component/channel-component/channel-detail/index.wxml' );
	;__wxRoute = "pages/club/component/channel-component/channel-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/channel-component/channel-detail/index.js";define("pages/club/component/channel-component/channel-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=n(require("../../../../../service/collect.js")),a=n(require("../../../../../utils/debounce.js"));function n(e){return e&&e.__esModule?e:{default:e}}Component({properties:{bbsInfo:{type:Object,value:{}},clubFollowState:{type:Boolean,value:!1},safeArea:{type:Boolean,value:!0},isInterRemoveFollowPop:{type:Boolean,value:!0}},data:{cancelFollowPop:!1,mainColor:"",bbsimgurl:""},lifetimes:{attached:function(){}},pageLifetimes:{show:function(){}},methods:{handleExtractColor:function(e){var t=this;this.createSelectorQuery().select("#myCanvas").fields({node:!0,size:!0}).exec((function(o){if(o.filter((function(e){return e})).length)try{wx.getImageInfo({src:e,success:function(a){a.width,a.height;var n=a.path,r=o[0].node,l=r.getContext("2d"),c=r.createImage();c.src=n,c.onload=function(o){l.drawImage(c,0,0,300,200);var a=l.getImageData(0,0,300,200).data,n=t.getMainColor(a),r=n;n="rgba("+n+")",console.log("mainColor",n),t.setData({bbsimgurl:e,mainColor:n,topBlackMask:"background: linear-gradient(180deg, rgba(35, 57, 105, 0) 0%, rgba(0, 0, 0, 0.05) 47%, #000000 99%);"},(function(){t.triggerEvent("mainColor",r)}))}}})}catch(e){console.error(e)}else console.error("没获取到",o)}))},getMainColor:function(e){for(var t={},o=e.length,a=0,n="",r=0;r<o;){if(0!==e[r+3]){var l="".concat(e[r],", ").concat(e[r+1],", ").concat(e[r+2],", ").concat(e[r+3]/255);t[l]=t[l]?t[l]+1:1,t[l]>a&&(a=t[l],n=l)}r+=4}return n},handleFollow:(0,a.default)(function(){var a=t(e().mark((function t(a){var n,r,l,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.data,r=n.clubFollowState,l=n.bbsInfo,e.next=3,o.default.put({objtitle:l.bbsname,objid:l.bbsid,objurl:"/club-package/pages/club-channel/index?id=".concat(l.bbsid),typeid:8});case 3:if("toLogin"!==(c=e.sent)){e.next=6;break}return e.abrupt("return");case 6:c&&(getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_forum_follow_click",{bbsid:l.bbsid}),wx.showToast({title:"已关注!",icon:"none"})),this.setData({clubFollowState:!r,cancelFollowPop:!1});case 8:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),setRemoveFollowState:function(){this.setData({clubFollowState:!1})},cancelFollow:(0,a.default)(t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.setData({cancelFollowPop:!0}),this.triggerEvent("showRemoveFollow");case 2:case"end":return e.stop()}}),t,this)}))),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/channel-component/channel-detail/index.js'});require("pages/club/component/channel-component/channel-detail/index.js");