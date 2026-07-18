$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clubs'])
Z([[7],[3,'clubList']])
Z([3,'index'])
Z([3,'clunHome'])
Z([3,'club'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'status-img'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'publicFlag']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'publicFlag']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'clubList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./pages/Myclub/Myclub.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var c7E=_n('view')
_rz(z,c7E,'class',0,e,s,gg)
var l9E=_v()
_(c7E,l9E)
var a0E=function(eBF,tAF,bCF,gg){
var xEF=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'id',3],[],eBF,tAF,gg)
var oFF=_n('span')
_rz(z,oFF,'class',7,eBF,tAF,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,8,eBF,tAF,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,9,eBF,tAF,gg)){cHF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
_(xEF,oFF)
_(bCF,xEF)
return bCF
}
l9E.wxXCkey=2
_2z(z,1,a0E,e,s,gg,l9E,'item','index','index')
var o8E=_v()
_(c7E,o8E)
if(_oz(z,10,e,s,gg)){o8E.wxVkey=1
}
o8E.wxXCkey=1
_(r,c7E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/Myclub/Myclub.wxml'] = [$gwx_XC_18, './pages/Myclub/Myclub.wxml'];else __wxAppCode__['pages/Myclub/Myclub.wxml'] = $gwx_XC_18( './pages/Myclub/Myclub.wxml' );
	;__wxRoute = "pages/Myclub/Myclub";__wxRouteBegin = true;__wxAppCurrentFile__="pages/Myclub/Myclub.js";define("pages/Myclub/Myclub.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../utils/util");Page({data:{clubList:"",openId:""},serch:function(t){wx.navigateTo({url:"/pages/search1/search?my=MY"})},onLoad:function(t){},getMyclub:function(){wx.showLoading({title:"加载中"});var e=this;a.requestGet(t.globalData.url+"tp-base/api/profile/myClubInfo",{openId:this.data.openId},(function(t){var a=t.data.data;200==t.data.code&&""!=a?e.setData({clubList:a}):e.setData({noData:"暂无加入的俱乐部"}),wx.hideLoading()}))},clunHome:function(t){var a=t.currentTarget.id,e=t.currentTarget.dataset.index+"";this.setData({clubListIndex:e}),wx.navigateTo({url:"/pages/ClubHomepage/ClubHomepage?id="+a})},onShow:function(){var t=wx.getStorageSync("openId");this.setData({openId:t}),this.getMyclub()}});
},{isPage:true,isComponent:true,currentFile:'pages/Myclub/Myclub.js'});require("pages/Myclub/Myclub.js");