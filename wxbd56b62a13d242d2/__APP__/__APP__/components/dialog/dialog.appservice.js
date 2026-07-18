$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'_catchTouch'])
Z([3,'dailog-container'])
Z([[7],[3,'title']])
Z([[7],[3,'content']])
Z(z[1])
Z([3,'dialog-footer'])
Z([[7],[3,'showCancelButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./components/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var o8C=_v()
_(r,o8C)
if(_oz(z,0,e,s,gg)){o8C.wxVkey=1
var c9C=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,3,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,4,e,s,gg)){lAD.wxVkey=1
}
var aBD=_n('slot')
_(c9C,aBD)
var tCD=_mz(z,'view',['catchtouchmove',5,'class',1],[],e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,7,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
_(c9C,tCD)
o0C.wxXCkey=1
lAD.wxXCkey=1
_(o8C,c9C)
}
o8C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/dialog/dialog.wxml'] = [$gwx_XC_1, './components/dialog/dialog.wxml'];else __wxAppCode__['components/dialog/dialog.wxml'] = $gwx_XC_1( './components/dialog/dialog.wxml' );
	;__wxRoute = "components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="components/dialog/dialog.js";define("components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{isShow:!1,title:"标题",content:"弹窗内容",cancelButton:"取消",confirmButton:"确定",showCancelButton:!1,submit:null,cancel:null},methods:{hide:function(){this.setData({isShow:!this.data.isShow})},_catchTouch:function(){},show:function(t){this.setData({isShow:!this.data.isShow,submit:null,cancel:null});t&&this.setData(t)},submit:function(){this.hide(),this.data.submit&&this.data.submit()},cancel:function(){this.hide(),this.data.cancel&&this.data.cancel()}}});
},{isPage:false,isComponent:true,currentFile:'components/dialog/dialog.js'});require("components/dialog/dialog.js");