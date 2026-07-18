$gwx10_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_14 || [];
function gz$gwx10_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toPageEditor'])
Z([3,'i-itembox'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'levelicon']])
Z([[7],[3,'showFollow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_14=true;
var x=['./tool-package/pages/author-following/follow-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_14_1()
var bUB=_mz(z,'view',['bindtap',0,'class',1,'data-item',1],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,4,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/author-following/follow-card/index.wxml'] = [$gwx10_XC_14, './tool-package/pages/author-following/follow-card/index.wxml'];else __wxAppCode__['tool-package/pages/author-following/follow-card/index.wxml'] = $gwx10_XC_14( './tool-package/pages/author-following/follow-card/index.wxml' );
	;__wxRoute = "tool-package/pages/author-following/follow-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/author-following/follow-card/index.js";define("tool-package/pages/author-following/follow-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../../../utils/debounce.js")),n=a(require("../../../../requests/request")),o=a(require("../../../../service/user")),i=require("../../../../service/follow.js");function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{item:{type:Object,observer:function(e){var t=this,r=o.default.getUser(),n=!0;r&&r.userid&&(n=r.userid!==parseInt(e.memberid)),(0,i.followQueryStatus)(e.memberid).then((function(e){t.setData({isFollow:e,showFollow:n})}))}}},data:{isAction:!1,showFollow:!0},methods:{handleFollow:function(){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))()},toPageEditor:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,o,i,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.currentTarget.dataset.item,o=n.authorid,i=n.memberid,a=n.identitytype){e.next=5;break}return e.next=4,this.getUserIdentityType(i);case 4:a=e.sent;case 5:wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(o||0,"&memberid=").concat(i,"&identitytype=").concat(a)}),this.backRefershStatus=!0;case 7:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),cancelFollowClick:(0,r.default)((function(e){var t=this;wx.showModal({title:"是否取消关注",success:function(r){r.confirm&&t.handleFollowInfo(e,2)}})}),300),confirmFollowClick:(0,r.default)((function(e){this.handleFollowInfo(e,1)}),300),handleFollowInfo:function(r,n){var o=this;return t(e().mark((function t(){var a,s,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.currentTarget.dataset,a.index,s=a.item,e.next=3,(0,i.followAction)(n,s.memberid);case 3:u=e.sent,o.setData({isFollow:u}),c={bizId:0,bizType:0,authorId:s.authorid,memberId:s.memberid,identityType:s.identitytype},1===n&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",c),2===n&&getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",c);case 8:case"end":return e.stop()}}),t)})))()},getUserIdentityType:function(r){return t(e().mark((function t(){var i,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=o.default.getUser(),e.next=4,n.default.getOrdinaryAuthor({data:{userid:r,fields:"NickName,HeadImage,fanscount,followcount",session:i?i.session:""}});case 4:if(0==(a=e.sent).returncode&&!a.result&&null!=a.result.IdentityType){e.next=7;break}throw a;case 7:return e.abrupt("return",a.result.IdentityType);case 10:return e.prev=10,e.t0=e.catch(0),console.log(e.t0),e.abrupt("return",0);case 14:case"end":return e.stop()}}),t,null,[[0,10]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/author-following/follow-card/index.js'});require("tool-package/pages/author-following/follow-card/index.js");