$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[8],'loadBottomShow',[[7],[3,'loadBottomShow']]])
Z([3,'listLoading'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./view/bbs/classlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var aZ=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,aZ)
var t1=_v()
_(r,t1)
var e2=_oz(z,2,e,s,gg)
var b3=_gd(x[0],e2,e_,d_)
if(b3){
var o4=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[0],2,383)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/classlist.wxml'] = [$gwx3_XC_1, './view/bbs/classlist.wxml'];else __wxAppCode__['view/bbs/classlist.wxml'] = $gwx3_XC_1( './view/bbs/classlist.wxml' );
	;__wxRoute = "view/bbs/classlist";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/classlist.js";define("view/bbs/classlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../requests/request");var t=require("../../utils/club/web-client.js"),e=require("../../utils/util.js");Page({data:{list:[],pageIndex:1},onLoad:function(t){getApp().ah_stat().Page.init(),e.bindUserInfo();this.setData({type:t.type}),"hot"==t.type?(this.setData({title:"热门论坛"}),this.getHotList()):"theme"==t.type&&(this.setData({title:"主题论坛"}),this.getThemeList())},onReady:function(){},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",desc:"汽车生活由此开始",path:"/view/bbs/classlist?type=".concat(this.data.type)})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},getThemeList:function(){var e=this;t.pGet("v1/api/bbs/getthemelist",{rowcount:20*this.data.pageIndex},(function(t){t.result.length>0&&e.setData({lowerbusy:!1,list:t.result})}))},getHotList:function(){var e=this;this.data.pageIndex>5?this.data.pageIndex=5:t.pGet("v1/api/bbs/gethotlist",{rowcount:20*this.data.pageIndex},(function(t){t.result.length>0&&e.setData({lowerbusy:!1,list:t.result})}))},itemTap:function(t){var e=t.currentTarget.dataset.url;wx.navigateTo({url:e})},onReachBottom:function(t){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({lowerbusy:!0}),this.setData({pageIndex:this.data.pageIndex+1}),"hot"==this.data.type?this.getHotList():"theme"==this.data.type&&this.getThemeList())}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/classlist.js'});require("view/bbs/classlist.js");