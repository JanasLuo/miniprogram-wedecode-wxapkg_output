$gwx_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_81 || [];
function gz$gwx_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dowmloadHidden']])
Z([3,'和你一起精彩'])
Z([3,'get-earnings-box'])
Z([3,'goBuyMember'])
Z([3,'get-earnings-top-interests'])
Z([3,'get-earnings-top-interests-right-my-icon'])
Z([3,'#000000'])
Z([3,'32'])
Z([3,'enter'])
Z([3,'downloadApp'])
Z([3,'get-earnings-content-top-title-right'])
Z([3,'my-icon'])
Z([3,'#808080'])
Z([3,'28'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_81=true;
var x=['./pages/get-earnings/get-earnings.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_81_1()
var t3T=_mz(z,'download',['dowmloadHidden',0,'modalMsg',1],[],e,s,gg)
_(r,t3T)
var e4T=_n('view')
_rz(z,e4T,'class',2,e,s,gg)
var b5T=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var o6T=_mz(z,'i-icon',['class',5,'color',1,'size',2,'type',3],[],e,s,gg)
_(b5T,o6T)
_(e4T,b5T)
var x7T=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var o8T=_mz(z,'i-icon',['class',11,'color',1,'size',2,'type',3],[],e,s,gg)
_(x7T,o8T)
_(e4T,x7T)
_(r,e4T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/get-earnings/get-earnings.wxml'] = [$gwx_XC_81, './pages/get-earnings/get-earnings.wxml'];else __wxAppCode__['pages/get-earnings/get-earnings.wxml'] = $gwx_XC_81( './pages/get-earnings/get-earnings.wxml' );
	;__wxRoute = "pages/get-earnings/get-earnings";__wxRouteBegin = true;__wxAppCurrentFile__="pages/get-earnings/get-earnings.js";define("pages/get-earnings/get-earnings.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/util.js"),o=require("../../utils/https.js"),t=getApp();Page({data:{myUserInfo:{},myLocationInfo:{},myHeight:"",platformmembervo:{},dowmloadHidden:!0},onLoad:function(e){this.setData({myHeight:t.globalData.viewHeightNum-354-296+"rpx"});var o=wx.getStorageSync("userInfo"),n=wx.getStorageSync("myLocationInfo");this.setData({myUserInfo:o,myLocationInfo:n})},onReady:function(){},onShow:function(){this.getMember()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){return e.from,{title:"加入星火，这里的网球不一样",imageUrl:"http://qiniu.wangqiuban.cn/FqyiNoarp8wCiThtesiq5BN1nSZl",path:"/pages/join-member/join-member?state=1&shareId=".concat(this.data.platformmembervo.shareUserId)}},goBuyMember:function(){wx.navigateTo({url:"/pages/join-member/join-member?state=".concat(this.data.platformmembervo.state)})},getMember:function(){var t=wx.getStorageSync("myLocationInfo"),n=this;o.requestPost({url:e.pageInfo.BSurl+e.apiInfo.platformMemberView,params:{accessToken:t.accessToken},message:"获取信息",success:function(e){n.setData({platformmembervo:e.platformmembervo}),wx.stopPullDownRefresh()},fail:function(e){}})},downloadApp:function(){wx.showModal({title:"温馨提示",content:"继续操作，请联系小清同学\r\n18912380040 ",confirmText:"确定",cancelText:"取消",cancelColor:"#000",confirmColor:"#deaf80",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"18912380040"})}})}});
},{isPage:true,isComponent:true,currentFile:'pages/get-earnings/get-earnings.js'});require("pages/get-earnings/get-earnings.js");