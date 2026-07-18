$gwx3_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
function gz$gwx3_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'list-rows-box'])
Z([[6],[[7],[3,'item']],[3,'image_url']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'video_url']],[1,'']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'pingxing']],[1,'0']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_12=true;
var x=['./train/pages/openClassRecord/openClassRecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_12_1()
var c9C=_v()
_(r,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_n('view')
_rz(z,bED,'class',2,aBD,lAD,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,3,aBD,lAD,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(bED,xGD)
if(_oz(z,4,aBD,lAD,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(bED,oHD)
if(_oz(z,5,aBD,lAD,gg)){oHD.wxVkey=1
}
oFD.wxXCkey=1
xGD.wxXCkey=1
oHD.wxXCkey=1
_(tCD,bED)
return tCD
}
c9C.wxXCkey=2
_2z(z,0,o0C,e,s,gg,c9C,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/openClassRecord/openClassRecord.wxml'] = [$gwx3_XC_12, './train/pages/openClassRecord/openClassRecord.wxml'];else __wxAppCode__['train/pages/openClassRecord/openClassRecord.wxml'] = $gwx3_XC_12( './train/pages/openClassRecord/openClassRecord.wxml' );
	;__wxRoute = "train/pages/openClassRecord/openClassRecord";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/openClassRecord/openClassRecord.js";define("train/pages/openClassRecord/openClassRecord.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util3.js");Page({data:{list:[]},getList:function(s){var e=this,a=wx.getStorageSync("userObj");t.request({url:"entry/wxapp/lesson_record",data:{uid:a.uid,class_id:s,type:3},success:function(t){e.setData({list:t.data.data.records})}})},onLoad:function(t){this.getList(t.id)},onShow:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'train/pages/openClassRecord/openClassRecord.js'});require("train/pages/openClassRecord/openClassRecord.js");