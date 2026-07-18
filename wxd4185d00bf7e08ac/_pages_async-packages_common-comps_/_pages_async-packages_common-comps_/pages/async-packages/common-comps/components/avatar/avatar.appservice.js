$gwx30_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_6 || [];
function gz$gwx30_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickAvatar'])
Z([a,[3,'user-avatar '],[[7],[3,'avatarSize']],[3,' '],[[2,'?:'],[[7],[3,'isLogin']],[1,''],[1,'unlogin']]])
Z([[7],[3,'avatarDeco']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_6=true;
var x=['./pages/async-packages/common-comps/components/avatar/avatar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_6_1()
var lQB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/avatar/avatar.wxml'] = [$gwx30_XC_6, './pages/async-packages/common-comps/components/avatar/avatar.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/avatar/avatar.wxml'] = $gwx30_XC_6( './pages/async-packages/common-comps/components/avatar/avatar.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/avatar/avatar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/avatar/avatar.js";define("pages/async-packages/common-comps/components/avatar/avatar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../config/hosts.js");Component({properties:{level:{type:Number,optionalTypes:[String],value:0},size:{type:String,default:"normal"},avatar:{type:String,default:""},avatarDeco:{type:String,default:""},isLogin:{type:Boolean,default:!1}},data:{avatarSize:"",avatarUrl:""},observers:{size:function(){this.updateAvatarSize()},avatar:function(){this.updateAvatarImage()}},lifetimes:{attached:function(){this.onAttached()}},methods:{onAttached:function(){this.updateAvatarSize(),this.updateAvatarImage()},updateAvatarSize:function(){var t=this.formatSize(this.properties.size);this.setData({avatarSize:t})},updateAvatarImage:function(){var t=this.properties.avatar,a="";"string"==typeof t&&t.trim()&&(a=t),this.setData({avatarUrl:a})},formatSize:function(t){return-1!==["normal","small"].indexOf(t)?t:"normal"},genMarkIconUrl:function(a){return"".concat(t.imageCDNPath,"icon-sp224-avatar-mark-").concat(a,".svg")},clickAvatar:function(){this.triggerEvent("clickAvatar")}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/avatar/avatar.js'});require("pages/async-packages/common-comps/components/avatar/avatar.js");