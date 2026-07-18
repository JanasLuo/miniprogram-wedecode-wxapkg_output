$gwx7_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_20 || [];
function gz$gwx7_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_20=true;
var x=['./detailpackage/component/joint-creation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/joint-creation/index.wxml'] = [$gwx7_XC_20, './detailpackage/component/joint-creation/index.wxml'];else __wxAppCode__['detailpackage/component/joint-creation/index.wxml'] = $gwx7_XC_20( './detailpackage/component/joint-creation/index.wxml' );
	;__wxRoute = "detailpackage/component/joint-creation/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/joint-creation/index.js";define("detailpackage/component/joint-creation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../utils/debounce.js")),n=s(require("../../../requests/request")),o=s(require("../../../service/user")),i=require("../../../service/follow.js");function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{jointList:{type:Array,value:[]},bizType:{type:Number,value:0},jointParams:{type:Object,value:{}}},data:{toPageAuthors:!1,currentUserId:0},pageLifetimes:{show:function(){var e=this.data,t=e.toPageAuthors,r=e.currentUserId;t&&0!==r&&(this.handleAuthorFollowStatus(r),this.data.toPageAuthors=!1,this.data.currentUserId=0)}},methods:{handleAuthor:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,a=this.data,n=a.bizType,i=a.jointParams,s=0;1===n&&(s=1),3===n&&(s=10),[12,13,14,206].includes(n)&&(s=2);var u=o.default.getUser();if(!(u&&u.userid||0!=s))return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:0}),void o.default.appLogin({statArgv:{source:0}});var c=getCurrentPages();if("tool-package/pages/editor/index"!==c[c.length-1].route){getApp().ah_stat().Event.stat("evt","click","article_detail_cooperator_avatarclick",r(r({},i),{},{author_type:2,coop_if:2})),this.data.toPageAuthors=!0,this.data.currentUserId=t.userId;var d=t.authorid||t.authorId;this.getEdit(d,t.userId)}}),300),getEdit:function(r,a){return t(e().mark((function t(){var o,i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o={_appid:"chejiahao",editor_typeids:"11,12"},e.next=4,n.default.getCmsEditorList({data:o});case 4:if(0===(i=e.sent).returncode){e.next=7;break}throw i;case 7:s=0,i.result.forEach((function(e,t){e.AutoHomeUserId==r&&(s=e.EditorId)})),wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(s||0,"&memberid=").concat(a,"&isFromJoint=1")}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),console.error(e.t0);case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()},handleFollow:(0,a.default)(function(){var a=t(e().mark((function t(a){var n,o,s,u,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.currentTarget.dataset.item,o=this.data,s=o.jointList,u=o.bizType,c=o.jointParams,e.next=4,(0,i.followAction)(1,n.userId,u);case 4:if(d=e.sent,getApp().ah_stat().Event.stat("evt","click","article_detail_cooperator_followclick",r(r({},c),{},{author_type:2,coop_if:2})),"toLogin"!=d){e.next=8;break}return e.abrupt("return");case 8:s.forEach((function(e){n.userId==e.userId&&(e.realtion=d?1:0)})),this.setData({jointList:s});case 10:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),handleAuthorFollowStatus:function(r){var a=this;return t(e().mark((function t(){var n,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r){e.next=2;break}return e.abrupt("return");case 2:return n=a.data.jointList,e.next=5,(0,i.followQueryStatus)(r);case 5:o=e.sent,n.forEach((function(e){r==e.userId&&(e.realtion=o?1:0)})),a.setData({jointList:n});case 8:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/joint-creation/index.js'});require("detailpackage/component/joint-creation/index.js");