$gwx_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_103 || [];
function gz$gwx_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'goUserInfo'])
Z([3,'button-item'])
Z([3,'my-icon arrow'])
Z([3,'#a8a8a8'])
Z([3,'36'])
Z([3,'enter'])
Z([3,'unbind'])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_103=true;
var x=['./pages/setting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_103_1()
var xS1=_n('view')
_rz(z,xS1,'class',0,e,s,gg)
var oT1=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var fU1=_mz(z,'i-icon',['class',3,'color',1,'size',2,'type',3],[],e,s,gg)
_(oT1,fU1)
_(xS1,oT1)
var cV1=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var hW1=_mz(z,'i-icon',['class',9,'color',1,'size',2,'type',3],[],e,s,gg)
_(cV1,hW1)
_(xS1,cV1)
var oX1=_mz(z,'i-icon',['class',13,'color',1,'size',2,'type',3],[],e,s,gg)
_(xS1,oX1)
_(r,xS1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/setting/index.wxml'] = [$gwx_XC_103, './pages/setting/index.wxml'];else __wxAppCode__['pages/setting/index.wxml'] = $gwx_XC_103( './pages/setting/index.wxml' );
	;__wxRoute = "pages/setting/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/setting/index.js";define("pages/setting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/https"),n=require("../../utils/util"),o=getApp();Page({data:{},onLoad:function(e){this.username=e.username,this.leftReleaseTime=e.leftReleaseTime},username:"",leftReleaseTime:"",goUserInfo:function(){o.globalData.visitor?wx.navigateTo({url:"/pages/login/login"}):wx.navigateTo({url:"/pages/user-info/user-info"})},unbind:function(){var o=wx.getStorageSync("myLocationInfo"),t=this;t.leftReleaseTime>0?wx.showModal({title:"解绑确认",content:"确定解除"+t.username+"的绑定吗？你还剩"+t.leftReleaseTime+"次解绑机会",confirmText:"确认解绑",cancelText:"再想想",cancelColor:"#000000",confirmColor:"#deaf80",success:function(a){a.confirm&&e.requestPost({url:n.pageInfo.BSurl+n.apiInfo.userreleaseWechat,params:{username:wx.getStorageSync("unionid"),accessToken:o.accessToken},message:"正在解绑",success:function(e){wx.removeStorageSync("myLocationInfo"),wx.reLaunch({url:"/pages/like/like?type=999"}),t.onShow()},fail:function(e){wx.showModal({title:"提示",content:e.data.msg+"\r\n请咨询小清同学",cancelText:"知道了",confirmText:"联系小清",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}})}})}}):wx.showModal({title:"提示",content:"该账号已无解绑次数，\r\n如需解绑请咨询小清同学",cancelText:"知道了",confirmText:"联系小清",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}})}});
},{isPage:true,isComponent:true,currentFile:'pages/setting/index.js'});require("pages/setting/index.js");