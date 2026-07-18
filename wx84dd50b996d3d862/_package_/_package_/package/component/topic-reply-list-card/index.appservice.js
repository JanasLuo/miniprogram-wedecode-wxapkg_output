$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'item']],[3,'quote']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./package/component/topic-reply-list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic-reply-list-card/index.wxml'] = [$gwx5_XC_7, './package/component/topic-reply-list-card/index.wxml'];else __wxAppCode__['package/component/topic-reply-list-card/index.wxml'] = $gwx5_XC_7( './package/component/topic-reply-list-card/index.wxml' );
	;__wxRoute = "package/component/topic-reply-list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic-reply-list-card/index.js";define("package/component/topic-reply-list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e};var a=require("../../../service/user.js");Component({properties:{item:Object,type:Number,index:Number,adventureId:Number},data:{},methods:{replyAddLike:function(e){var d=this;console.log(e);var r=e.currentTarget.dataset,i=r.id,s=r.liked,p=a.getUser();p?"38"==this.data.type?t.default.addAdventureReplyPraise({data:{_appid:"app",uc_ticket:p.session,currentMemberId:p.userid,replyId:i,deviceId:getApp().globalData.openid,sessionId:p.session,autohomeua:getApp().globalData.autohomeua,adventureId:this.data.adventureId,replyMemberId:p.userid,appid:this.data.type,pm:0,v:0,app:0}}).then((function(e){d.triggerEvent("likeReply",{replyId:i,index:d.data.index,state:s})})):t.default.replyAddUpcomment({data:{replyId:i,userId:p.userid,appid:this.data.type}}).then((function(e){d.triggerEvent("likeReply",{replyId:i,index:d.data.index,state:s})})):a.authorizelogin()},replyClick:function(e){var t=this.data.item;this.triggerEvent("reply",{replyId:t.replyId,userId:t.userId})},clickAvatar:function(){var e=this.data.item.userId;wx.navigateTo({url:"/tool-package/pages/editor/index?$userid=0&memberid=".concat(e,"&identitytype=0")})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic-reply-list-card/index.js'});require("package/component/topic-reply-list-card/index.js");