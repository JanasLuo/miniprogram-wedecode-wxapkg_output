$gwx44_XC_110=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_110 || [];
function gz$gwx44_XC_110_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_110_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_110_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_110_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'hotArea']])
Z([[7],[3,'mvBid']])
Z([3,'handleMvReport'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'name']])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_110_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_110_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_110=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_110=true;
var x=['./youxuan-sub-1/9e41.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_110_1()
var c0SB=_v()
_(r,c0SB)
var hATB=function(cCTB,oBTB,oDTB,gg){
var aFTB=_mz(z,'gfdd',['noData',-1,'bid',2,'bind:mvReport',1,'data-index',2,'data-name',3],[],cCTB,oBTB,gg)
_(oDTB,aFTB)
return oDTB
}
c0SB.wxXCkey=4
_2z(z,1,hATB,e,s,gg,c0SB,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_110";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_110();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-1/9e41.wxml'] = [$gwx44_XC_110, './youxuan-sub-1/9e41.wxml'];else __wxAppCode__['youxuan-sub-1/9e41.wxml'] = $gwx44_XC_110( './youxuan-sub-1/9e41.wxml' );
	;__wxRoute = "youxuan-sub-1/9e41";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-1/9e41.js";define("youxuan-sub-1/9e41.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,a=require("./_api.js").qw.Component,t=e().yx_req("./1838.js")(e().yx_req("./8e21.js")),i=e().yx_req("./b8a1.js")(a),r=e();i({properties:{hotArea:{type:Array,value:[]},ispreview:{type:Boolean,value:!0},mvBid:{type:String,value:""},lxParams:{type:Object,value:{}}},data:{},ready:function(){var e,a,t=this;this.isMv={},null==(e=this.data)||null==(a=e.hotArea)||a.forEach((function(e,a){t.handleMvReport({index:a,name:e.name})}))},methods:{areaJump:function(e){this.triggerEvent("clickHotArea",e.target.dataset)},handleMvReport:function(e){var a=e.index,i=e.name;this.isMv[a]||(this.isMv[a]=!0,r.$lxLog.mv(this.data.mvBid,(0,t.default)({},this.data.lxParams,{index_id:a,sub_module_name:i})))}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-1/9e41.js'});require("youxuan-sub-1/9e41.js");