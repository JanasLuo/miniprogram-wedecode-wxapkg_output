$gwx29_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_60 || [];
function gz$gwx29_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([a,[3,'invite-bar-container '],[[2,'?:'],[[7],[3,'isNoTop']],[1,'no-top'],[1,'']]])
Z([3,'ibc__avatar'])
Z([3,'aspectFill'])
Z([[2,'||'],[[6],[[7],[3,'inviterInfo']],[3,'avatarUrl']],[1,'/zhenguo/images/avatar-default.png']])
Z([3,'onClickClose'])
Z([3,'ibc__close'])
Z([3,'ibc__close-image'])
Z(z[3])
Z([3,'https://p0.meituan.net/scarlett/7c0b47e0c50226f95b173a0ff07f37d6703.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_60=true;
var x=['./zhenguo/pages/product/com/invite-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_60_1()
var c0M=_v()
_(r,c0M)
if(_oz(z,0,e,s,gg)){c0M.wxVkey=1
var hAN=_n('view')
_rz(z,hAN,'class',1,e,s,gg)
var oBN=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(hAN,oBN)
var cCN=_mz(z,'button',['bind:tap',5,'class',1],[],e,s,gg)
var oDN=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(cCN,oDN)
_(hAN,cCN)
_(c0M,hAN)
}
c0M.wxXCkey=1
c0M.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/invite-bar.wxml'] = [$gwx29_XC_60, './zhenguo/pages/product/com/invite-bar.wxml'];else __wxAppCode__['zhenguo/pages/product/com/invite-bar.wxml'] = $gwx29_XC_60( './zhenguo/pages/product/com/invite-bar.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/invite-bar";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/invite-bar.js";define("zhenguo/pages/product/com/invite-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=require("../../../npm/@mtfe/weapp-privacy-api/index.js").default,i=require("../../../npm/apis/user.js"),o=require("../../../core/auth");var a=(0,((e=require("../../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e}).default)(),r=!0;n({properties:{isNoTop:Boolean},data:{isShow:!1,inviterInfo:{}},methods:{onClickClose:function(){this.setData({isShow:!1})},onClickRegister:function(){var e=this;(0,o.login)().then((function(n){e.showTips(n),e.setData({isShow:!1})}))},showTips:function(e,n){if(void 0===e&&(e={}),void 0===n&&(n=!0),n||e.firstLogin){var i=e.firstLogin?"恭喜你注册成功，专属新人优惠券将下发到你的账户，请及时关注！":"你已经是美团民宿的用户啦，新手奖励留给其他宝宝吧！";setTimeout((function(){t.showModal({title:"",content:i,showCancel:!1,confirmText:"我知道了"})}),500)}},prepareInviterInfo:function(e){var n=this;a.globalData.token||(0,i.getUserInfo)(e).then((function(e){console.log("user info",e),n.setData({inviterInfo:e.data,isShow:!0})}))}},attached:function(){var e=this,n=a.globalData.inviteCode,t=a.globalData.inviterId;console.log("invite code",t,n),t&&n&&!a.globalData.token&&(r||this.prepareInviterInfo(t),r=!1,(0,o.onAfterSilentLogin)((function(n){e.showTips(n,!1),e.prepareInviterInfo(t)})))},detached:function(){(0,o.offAfterSilentLogin)(this.prepareInviterInfo)}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/invite-bar.js'});require("zhenguo/pages/product/com/invite-bar.js");