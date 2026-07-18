$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'handleCancel'])
Z([3,'userinfo-mask'])
Z([3,'handleTap'])
Z([3,'mask-box'])
Z([[2,'!'],[[7],[3,'notNickname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./components/userinfo-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var c1D=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,5,e,s,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
_(oZD,c1D)
_(hYD,oZD)
}
hYD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/userinfo-mask/index.wxml'] = [$gwx_XC_4, './components/userinfo-mask/index.wxml'];else __wxAppCode__['components/userinfo-mask/index.wxml'] = $gwx_XC_4( './components/userinfo-mask/index.wxml' );
	;__wxRoute = "components/userinfo-mask/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/userinfo-mask/index.js";define("components/userinfo-mask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=(t=require("../../@babel/runtime/regenerator"))&&t.__esModule?t:{default:t},e=require("../../@babel/runtime/helpers/asyncToGenerator");var n=getApp({allowDefault:!0}).tms,r="https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132";Component({properties:{iconPath:{type:String,value:"./images/default_icon.png"},title:{type:String,value:"用户信息"},desc:{type:String,value:"设置你的头像，昵称以更好的提供服务"},btnStyle:{type:Boolean}},observers:{"avatarUrl, nickNamestandard":function(t,a){t&&t!==r&&a?this.setData({confirm_btn:!0}):this.setData({confirm_btn:!1})},nickNameInput:function(t){""!==t?this.setData({notNickname:!1}):this.setData({notNickname:!0})}},data:{focus:!1,isShow:!1,nickNamestandard:!1,notNickname:!0,tmsDefaultAvatarUrl:"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png",wxDefaultAvatarUrl:r,avatarUrl:r,nickNameInput:"",confirm_btn:!1},methods:{handleCancel:function(){this.setData({isShow:!1,avatarUrl:r,nickNameInput:"",confirm_btn:!1})},handleNickcancel:function(){var t=this;console.log("清除input内容"),this.setData({nickNameInput:"",nickNamestandard:!1},(function(){t.setData({focus:!0})}))},updateAvatar:function(t){console.log("updateAvatar",t);var a=t.detail.avatarUrl;this.setData({avatarUrl:a})},handleNickNameChange:function(t){console.log("handleNickNameChange",t),this.getByteLen(t.detail.value)>32?this.setData({nickNameInput:this.data.nickNameInput}):this.setData({nickNameInput:t.detail.value})},handleNickNameChangeBlur:function(t){console.log("handleNickNameChangeBlur",t);var a=t.detail.value;return/\/+|\<+|\>+/g.test(a)?(setTimeout((function(){wx.showToast({title:"输入内容不应含<>/",icon:"none"})}),300),void this.setData({nickNamestandard:!1})):""===a.trim()?(setTimeout((function(){wx.showToast({title:"没有输入昵称，请重新填写",icon:"none"})}),300),void this.setData({nickNamestandard:!1})):void this.setData({nickNamestandard:!0})},getByteLen:function(t){for(var a=0,e=0;e<t.length;e++){var n=t.charCodeAt(e);a+=n>=0&&n<=128?1:2}return a},confirm:function(){var t=this;return e(a.default.mark((function e(){var r,i,o,s,c,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(t.data.confirm_btn){a.next=2;break}return a.abrupt("return");case 2:return a.next=4,n.createRequest().upload("user/uploadavatar",t.data.avatarUrl,{});case 4:if(r=a.sent,i=r.errCode,o=r.resData,s=r.errMsg,c=null==o?void 0:o.headImgUrl,0!==i){a.next=18;break}return console.log("头像更新成功"),a.next=13,n.createRequest().post("user/info",{nickName:t.data.nickNameInput,avatarUrl:c});case 13:u=a.sent,0===u.errCode&&(wx.showToast({icon:"success",title:"更新成功"}),t.setData({isShow:!1}),t.triggerEvent("confirmTap",{userNickName:t.data.nickNameInput,userAvatarUrl:c})),a.next=19;break;case 18:wx.showToast({icon:"none",title:s||"更新失败"});case 19:case"end":return a.stop()}}),e)})))()}}});
},{isPage:false,isComponent:true,currentFile:'components/userinfo-mask/index.js'});require("components/userinfo-mask/index.js");