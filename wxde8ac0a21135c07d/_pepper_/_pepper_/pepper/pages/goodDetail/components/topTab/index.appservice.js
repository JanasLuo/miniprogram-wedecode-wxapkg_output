$gwx46_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_86 || [];
function gz$gwx46_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'tabTap'])
Z([a,[3,'tab-item '],[[2,'?:'],[[2,'==='],[[7],[3,'tabIndex']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'hover'])
Z([3,'tab-line'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'tabIndex']],[[7],[3,'index']]],[1,'https://p1.meituan.net/scarlett/0826ea7d2f516ed2e8f0d0601acc66cd938.png'],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_86=true;
var x=['./pepper/pages/goodDetail/components/topTab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_86_1()
var eRQB=_v()
_(r,eRQB)
var bSQB=function(xUQB,oTQB,oVQB,gg){
var cXQB=_mz(z,'view',['bindtap',2,'class',1,'data-index',2,'hoverClass',3],[],xUQB,oTQB,gg)
var hYQB=_mz(z,'image',['class',6,'src',1],[],xUQB,oTQB,gg)
_(cXQB,hYQB)
_(oVQB,cXQB)
return oVQB
}
eRQB.wxXCkey=4
_2z(z,0,bSQB,e,s,gg,eRQB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/topTab/index.wxml'] = [$gwx46_XC_86, './pepper/pages/goodDetail/components/topTab/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/topTab/index.wxml'] = $gwx46_XC_86( './pepper/pages/goodDetail/components/topTab/index.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/components/topTab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/components/topTab/index.js";define("pepper/pages/goodDetail/components/topTab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/pepperGetApp"),t=null;Component({properties:{tabList:{type:Array,value:["商品","门店","详情","推荐"]},tabIndex:{type:Number,value:0},isShow:{type:Boolean,value:!1}},data:{navHeight:0},attached:function(){t||(t=(0,e.getPepperApp)()),this.setData({navHeight:t.globalData.systemInfo.navBarHeightRpx})},methods:{tabTap:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("change",t)}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/components/topTab/index.js'});require("pepper/pages/goodDetail/components/topTab/index.js");