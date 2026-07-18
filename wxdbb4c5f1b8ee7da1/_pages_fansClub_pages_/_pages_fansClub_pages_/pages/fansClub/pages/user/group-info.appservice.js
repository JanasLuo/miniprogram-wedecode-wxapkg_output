$gwx29_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_17 || [];
function gz$gwx29_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupInfo']],[3,'personalQRCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_17=true;
var x=['./pages/fansClub/pages/user/group-info.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_17_1()
var ePF=e_[x[0]].j
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bQF.wxXCkey=1
ePF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/group-info.wxml'] = [$gwx29_XC_17, './pages/fansClub/pages/user/group-info.wxml'];else __wxAppCode__['pages/fansClub/pages/user/group-info.wxml'] = $gwx29_XC_17( './pages/fansClub/pages/user/group-info.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/group-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/group-info.js";define("pages/fansClub/pages/user/group-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{groupInfo:{comment:"",groupQRCode:"",personalQRCode:""}},onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId,this.fetchGroupInfo()},fetchGroupInfo:function(){var e=this;t.request().get("/api/planetplus/home/group/query.json").header({"content-type":"application/json",token:t.$user&&t.$user.token}).query({fanActivityItemId:this.fanActivityItemId}).proxyhost("fansclub").end().then((function(t){var o=t.body,r=o.success,a=o.alertMsg,n=(o.code,o.errMsg,o.data);if(r){var i=void 0===n?{}:n;return!i.groupQRCode&&a&&e.toast(a),void e.setData({groupInfo:i})}a&&e.toast(a)})).catch(this.reportError)},onPreviewImage:function(t){var e=t.currentTarget.dataset.image,o=this.data.groupInfo;if(e&&o[e]){var r=[o.groupQRCode];o.personalQRCode&&r.push(o.personalQRCode),wx.previewImage({current:o[e],urls:r})}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/group-info.js'});require("pages/fansClub/pages/user/group-info.js");