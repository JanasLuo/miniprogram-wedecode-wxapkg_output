$gwx83_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_44 || [];
function gz$gwx83_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'live']],[3,'author']])
Z([3,'imgBox'])
Z(z[1])
Z([3,'headImg'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'60'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,10]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,11]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_44=true;
var x=['./pages/jd_live/components/statusBar/anchorCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_44_1()
var aHL=_v()
_(r,aHL)
if(_oz(z,0,e,s,gg)){aHL.wxVkey=1
var tIL=_mz(z,'view',['class',1,'ref',1],[],e,s,gg)
var bKL=_mz(z,'jfs-image',['class',3,'src',1,'width',2],[],e,s,gg)
_(tIL,bKL)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,6,e,s,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
_(aHL,tIL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = [$gwx83_XC_44, './pages/jd_live/components/statusBar/anchorCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = $gwx83_XC_44( './pages/jd_live/components/statusBar/anchorCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/statusBar/anchorCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/statusBar/anchorCard/index.js";define("pages/jd_live/components/statusBar/anchorCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var o=require("../../../../../bases/component"),t=require("../../../api/common"),i=e(require("../../../emitter/index")),l=e(require("../../../utils/jumpUtils")),r=e(require("../../../utils/mping")),n=e(require("../../../utils/loginUtils")),u=require("../../../utils/common"),s=require("../../../behaviors/exposureBP");new o.JDComponent({behaviors:[s.exposureBPAfterAction],properties:{live:{type:Object,value:{}},viewer:{type:Number,value:0}},data:{isFollowed:!0},lifetimes:{ready:function(){this.autoFollowed=this.autoFollowed.bind(this),i.default.on("autoFollowed",this.autoFollowed)},detached:function(){i.default.off("autoFllowed",this.autoFollowed)}},observers:{"live.author.followStatus":function(e){var o=this;0===e&&this.setData({isFollowed:!1},function(){o.createExposureBP(".no-follow","exposureFollowBtn")})}},methods:{follow:function(e){var o=this;n.default.checkLogin().then(function(t){if(t)o.doFollow(e);else{var i=encodeURIComponent((0,u.getCurrentPagePath)());l.default.redirectToLogin({returnPage:i}).then(function(){o.follow(e)})}})},doFollow:function(e){var o=this,i=this.properties.live.author,l=this.data.isFollowed;(0,t.followAuthorToM)({authorId:i.authorId,op:l?2:1}).then(function(i){var n=i.code,u=i.subCode,s=i.data;if(n===t.SUCCESS_CODE&&u===t.SUCCESS_CODE&&s){var a=s.followStatus,d=s.msg;o.setData({isFollowed:1===a}),wx.showToast({title:d,icon:"none",duration:2e3})}else l?wx.showToast({title:"取关失败",icon:"none",duration:2e3}):wx.showToast({title:"关注失败",icon:"none",duration:2e3});r.default.click({eventId:"W_jdgwxcx_LiveRoomFollowClick",payload:{followState:l?0:1},store:{live:o.properties.live},event:e})})},autoFollowed:function(){this.setData({isFollowed:!0})},exposureFollowBtn:function(){var e=this.properties.live;r.default.exposure({eventId:"W_jdgwxcx_LiveRoomFollowExpo",store:{live:e}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/statusBar/anchorCard/index.js'});require("pages/jd_live/components/statusBar/anchorCard/index.js");