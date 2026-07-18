$gwx57_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_83 || [];
function gz$gwx57_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'state']],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_83=true;
var x=['./packages/async-minor/components/ump/marketing-page/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_83_1()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = [$gwx57_XC_83, './packages/async-minor/components/ump/marketing-page/icon/index.wxml'];else __wxAppCode__['packages/async-minor/components/ump/marketing-page/icon/index.wxml'] = $gwx57_XC_83( './packages/async-minor/components/ump/marketing-page/icon/index.wxml' );
	;__wxRoute = "packages/async-minor/components/ump/marketing-page/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/ump/marketing-page/icon/index.js";define("packages/async-minor/components/ump/marketing-page/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lk1m",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lk1m:function(t,e,o){o.r(e);var a=o("rqVN"),i=o("BoIy"),r=o("RY8z"),s=o("STCT"),n=o("1oaI");Object(a.b)({behaviors:[n.a],data:{popupController:{isShow:!1},iconImgStyle:"background-image: url(https://img01.yzcdn.cn/upload_files/2021/10/19/Fod8WsdlHHOZgINop9qK4n0om66y.gif)"},properties:{customPosition:{type:Boolean,default:!1},pBottom:{type:String,default:""},pGoaway:{type:Number,default:!1}},attached(){this.data.customPosition||(this.iconController=new i.a().setIcon(this,{priority:60,height:48,cb:[t=>{this.setYZData({bottom:t+"px;"})},t=>{this.setYZData({goaway:t})}]}))},detached(){this.data.customPosition||(this.iconController.setIcon(this,{height:0}),this.iconController.destroy(this))},methods:{eventHandler(t){var{target:{dataset:{event:e}}}=t;"navigateToMarketingPage"===e&&r.a.navigate({url:s.a.url.activityMarketingPage})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/ump/marketing-page/icon/index.js'});require("packages/async-minor/components/ump/marketing-page/icon/index.js");