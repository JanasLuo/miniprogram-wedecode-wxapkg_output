$gwx16_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_48 || [];
function gz$gwx16_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'npcList']])
Z([3,'id'])
Z([3,'gotoCastDetail'])
Z([3,'npc-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'playRoleStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_48=true;
var x=['./pages/show/detail/components/npc-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_48_1()
var oFL=_v()
_(r,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_mz(z,'view',['bindtap',2,'class',1,'data-id',2],[],tIL,aHL,gg)
var xML=_v()
_(oLL,xML)
if(_oz(z,5,tIL,aHL,gg)){xML.wxVkey=1
}
xML.wxXCkey=1
_(eJL,oLL)
return eJL
}
oFL.wxXCkey=2
_2z(z,0,lGL,e,s,gg,oFL,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = [$gwx16_XC_48, './pages/show/detail/components/npc-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = $gwx16_XC_48( './pages/show/detail/components/npc-list/index.wxml' );
	;__wxRoute = "pages/show/detail/components/npc-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/npc-list/index.js";define("pages/show/detail/components/npc-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e=require("miniprogram-computed"),a=getApp();a.MovieComponent({behaviors:[e],properties:{list:{type:Array,value:[]}},data:{},computed:{npcList:function(e){var i=(e||{}).list;return(void 0===i?[]:i).map((function(e){var i=t({},e);return i.makeUpPhotoCutUrl=a.img(i.makeUpPhoto,{w:144,h:192}),i.playRole&&i.playRole.length>0&&(i.playRoleStr="饰 "+i.playRole[0]+(i.playRole.length>1?"等":"")),i}))}},pageLifetimes:{},ready:function(){this.stats("view","b_movie_1kh46axa_mv")},methods:{gotoCastDetail:function(t){var e=(t.currentTarget.dataset||{}).id;e&&(this.triggerEvent("item-click"),a.goto("/pages/showsubs/actor-detail/index?id="+e),this.setTag("movie",{c_c21utqjf:{bid:"b_movie_1kh46axa_mc"}}),this.stats("b_movie_1kh46axa_mc"))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/npc-list/index.js'});require("pages/show/detail/components/npc-list/index.js");