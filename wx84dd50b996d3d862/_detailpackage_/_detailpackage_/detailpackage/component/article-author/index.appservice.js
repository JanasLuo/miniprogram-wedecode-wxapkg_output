$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'article__author article__flex-center article__flex-start'])
Z([[2,'!'],[[7],[3,'noHead']]])
Z([3,'toPageAuthor'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'nav']]],[[2,'!='],[[7],[3,'theme']],[1,'authors']]])
Z([[6],[[7],[3,'memberInfo']],[3,'publishIpName']])
Z([[2,'&&'],[[7],[3,'follow']],[[7],[3,'followLoad']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./detailpackage/component/article-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'catchtap',2,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,3,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
oH.wxXCkey=1
_(oD,hG)
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-author/index.wxml'] = [$gwx7_XC_0, './detailpackage/component/article-author/index.wxml'];else __wxAppCode__['detailpackage/component/article-author/index.wxml'] = $gwx7_XC_0( './detailpackage/component/article-author/index.wxml' );
	;__wxRoute = "detailpackage/component/article-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-author/index.js";define("detailpackage/component/article-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/cache/cacheutil.js")),n=u(require("../../../utils/debounce.js")),o=u(require("../../../service/user")),i=require("../../../service/follow.js");function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{nav:{type:Boolean,value:!1},theme:{type:String,value:""},noHead:{type:Boolean,value:!1},noExt:{type:Boolean,value:!1},follow:{type:Boolean,value:!0},unfollow:{type:Boolean,value:!1},hideGuide:{type:Boolean,value:!1},bizId:{type:Number,value:0},bizType:{type:Number,value:0},memberInfo:{type:Object,value:{authorId:0,memberId:0,avatar:"",nickname:"",publishtime:""},observer:function(e){e&&e.memberId&&this.data.follow&&this.handleAuthorFollowStatus(e.memberId),e&&e.publishIpName&&this.setData({publishIpName:e.publishIpName.replace(/市|省/g,"")})}},relatedSeriesInfo:{type:Object,value:""}},data:{avatarDefault:"",followLoad:!1,followed:!1,toPageAuthors:!1,animationData:null,publishIpName:""},lifetimes:{attached:function(){var e=o.default.getUser();if(e&&(!e||e.userid)){var t=this.data.memberInfo;if(t){var a=t.memberId;this.setData({follow:e.userid!==parseInt(a)})}}}},pageLifetimes:{show:function(){var e=this.data,t=e.follow,a=e.memberInfo,r=e.toPageAuthors;t&&r&&a&&(console.log("刷新状态"),this.handleAuthorFollowStatus(a.memberId),this.data.toPageAuthors=!1)}},methods:{avatarError:function(){this.setData({avatarDefault:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},toPageAuthor:(0,n.default)((function(){var e=this.data,t=e.theme,a=e.bizType,r=e.memberInfo,n=r.authorId,i=r.memberId;if(11!==a){var u=0;1===a&&(u=1),3===a&&(u=10),[12,13,14,206].includes(a)&&(u=2);var l=o.default.getUser();if(!(l&&l.userid||0!=u))return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:0}),void o.default.appLogin({statArgv:{source:0}});var s=[];if(s.push("authors"===t),s.push(5===a),s.push(!i),s.push(1===a&&!n),!s.includes(!0)){var c=getCurrentPages();"tool-package/pages/editor/index"!==c[c.length-1].route&&(this.data.toPageAuthors=!0,wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(n||0,"&memberid=").concat(i,"&identitytype=").concat(u)}))}}}),300),handleAuthorFollowStatus:function(e){var r=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,(0,i.followQueryStatus)(e);case 4:n=t.sent,r.dataset.followed=n,r.setData({followed:n,followLoad:!0}),r.guideOperationStepInit();case 8:case"end":return t.stop()}}),a)})))()},followClick:(0,n.default)((function(e){var t=this,a=this.data,r=a.unfollow,n=a.bizId,o=a.bizType,i=a.memberInfo,u=i.authorId,l=i.memberId,s=i.identityType,c=e.currentTarget.dataset.type,d={bizId:n,bizType:o,authorId:u||0,memberId:l,identityType:s||0};"follow"===c&&(getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",d),this.handleFollowClick(1)),r&&"cancel"===c&&wx.showModal({title:"是否取消关注",success:function(e){e.confirm&&(getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",d),t.handleFollowClick(2))}})}),300),handleFollowClick:function(r){var n=this;return a(t().mark((function a(){var o,u,l,s,c,d,p,f,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.data,u=o.bizType,l=o.memberInfo,s=o.memberInfo,c=s.memberId,d=s.renderNumber,t.next=3,(0,i.followAction)(r,c,u);case 3:p=t.sent,n.setData({followed:p}),f=getCurrentPages(),(m=f[f.length-1]).data.memberInfo&&m.setData({memberInfo:e(e({},l),{},{renderNumber:d?d+1:0})});case 8:case"end":return t.stop()}}),a)})))()},guideFollowsAnimation:function(){var e=this;return a(t().mark((function a(){var r,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:6}),r=e.data.followed,(n=[]).push(r),!n.includes(!0)){t.next=6;break}return t.abrupt("return");case 6:(o=wx.createAnimation()).scale(1.05).step({duration:300,timingFunction:"linear"}),[1,2].map((function(e){[-5,0,5,0].map((function(e){o.rotateZ(e).step({duration:75,timingFunction:"linear"})}))})),o.scale(1).step({duration:300,timingFunction:"linear"}),e.setData({animationData:o.export()});case 11:case"end":return t.stop()}}),a)})))()},guideOperationStepInit:function(){var e=this;return a(t().mark((function a(){var n,o,i,u,l,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,o=n.nav,i=n.follow,u=n.bizType,l=n.hideGuide,(s=[]).push(o),s.push(!i),s.push(u<=0),s.push(l),!s.includes(!0)){t.next=8;break}return t.abrupt("return");case 8:if(!wx.canIUse("getEnterOptionsSync")){t.next=14;break}if(c=[1154,1177,1195,1208],d=wx.getEnterOptionsSync(),!(c.indexOf(parseInt(d.scene))>=0)){t.next=14;break}return e.guideFollowsAnimation(),t.abrupt("return");case 14:r.default.remove(r.default.guideNewFunctionArticle);case 15:case"end":return t.stop()}}),a)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-author/index.js'});require("detailpackage/component/article-author/index.js");