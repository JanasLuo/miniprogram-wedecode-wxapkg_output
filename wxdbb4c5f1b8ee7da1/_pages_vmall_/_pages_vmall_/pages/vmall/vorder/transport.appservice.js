$gwx22_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_8 || [];
function gz$gwx22_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'mode']],[1,'activity']])
Z(z[0])
Z([[2,'==='],[[7],[3,'mode']],[1,'activity']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_8=true;
var x=['./pages/vmall/vorder/transport.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_8_1()
var oTC=e_[x[0]].j
var cUC=_v()
_(r,cUC)
if(_oz(z,0,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(r,oVC)
if(_oz(z,1,e,s,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(r,lWC)
if(_oz(z,2,e,s,gg)){lWC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[1],e_,x[0],e,s,r,gg);
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
oTC.pop()
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1],x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/transport.wxml'] = [$gwx22_XC_8, './pages/vmall/vorder/transport.wxml'];else __wxAppCode__['pages/vmall/vorder/transport.wxml'] = $gwx22_XC_8( './pages/vmall/vorder/transport.wxml' );
	;__wxRoute = "pages/vmall/vorder/transport";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vorder/transport.js";define("pages/vmall/vorder/transport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_k7tlvpga",data:{addressStatus:["在途中","已揽收","疑难","已签收","退签","同城派送中","退回","转单"],logisticsDetail:{}},onLoad:function(t){this.options=t,this.loading(!0),this.fetchLogisticsDetail(),this.setData({mode:t.mode})},fetchLogisticsDetail:function(){var e=this,s=this.options.orderId,i=t.$user,a=i.userId,o=i.token;this.loading(),t.request().get("/logistics/expressTracking").config("loading",!0).header({"x-ta":"true",token:o,userId:a}).query("orderId",s).proxy("api").end().then((function(t){e.loading(!1);var s=t.body,i=s.data;if(s.success){var a=i.expressCompanyName.indexOf("快递");a>-1&&(i.expressCompanyName=i.expressCompanyName.slice(0,a)),e.setData({logisticsDetail:i})}else e.toast(t.body.errMsg)}))},copyLogisticsId:function(t){this.stats("movie_rqxhqxzc");var e=t.currentTarget.dataset.number.toString();wx.setClipboardData({data:e,success:function(t){},complete:function(){}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vorder/transport.js'});require("pages/vmall/vorder/transport.js");