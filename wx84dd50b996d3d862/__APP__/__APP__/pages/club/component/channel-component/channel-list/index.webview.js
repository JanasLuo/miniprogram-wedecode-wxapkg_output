$gwx_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_84 || [];
function gz$gwx_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'club-channel-list'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'margin-top: 300rpx;'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z(z[1])
Z([[2,'!='],[[6],[[7],[3,'channelList']],[3,'length']],[1,0]])
Z([[7],[3,'channelList']])
Z([3,'index'])
Z([3,'clubDetail'])
Z([[7],[3,'item']])
Z([[2,'=='],[[2,'-'],[[6],[[7],[3,'channelList']],[3,'length']],[1,1]],[[7],[3,'index']]])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'>'],[[6],[[7],[3,'channelList']],[3,'length']],[1,5]]])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'=='],[[6],[[7],[3,'channelList']],[3,'length']],[1,0]]])
Z([3,'padding-top: 200rpx'])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_84=true;
var x=['./pages/club/component/channel-component/channel-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_84_1()
var o4GC=_n('view')
_rz(z,o4GC,'class',0,e,s,gg)
var l5GC=_v()
_(o4GC,l5GC)
if(_oz(z,1,e,s,gg)){l5GC.wxVkey=1
var a6GC=_n('view')
_rz(z,a6GC,'style',2,e,s,gg)
var t7GC=_mz(z,'page-loading',['networkAwait',3,'networkFailed',1],[],e,s,gg)
_(a6GC,t7GC)
_(l5GC,a6GC)
}
var e8GC=_n('view')
_rz(z,e8GC,'hidden',5,e,s,gg)
var b9GC=_v()
_(e8GC,b9GC)
if(_oz(z,6,e,s,gg)){b9GC.wxVkey=1
var oBHC=_v()
_(b9GC,oBHC)
var fCHC=function(hEHC,cDHC,oFHC,gg){
var oHHC=_n('view')
var lIHC=_mz(z,'feed-card',['bind:detail',9,'item',1,'noBorder',2],[],hEHC,cDHC,gg)
_(oHHC,lIHC)
_(oFHC,oHHC)
return oFHC
}
oBHC.wxXCkey=4
_2z(z,7,fCHC,e,s,gg,oBHC,'item','index','index')
var xAHC=_v()
_(b9GC,xAHC)
if(_oz(z,12,e,s,gg)){xAHC.wxVkey=1
var aJHC=_n('list-bottom')
_rz(z,aJHC,'isEnd',13,e,s,gg)
_(xAHC,aJHC)
}
xAHC.wxXCkey=1
xAHC.wxXCkey=3
}
var o0GC=_v()
_(e8GC,o0GC)
if(_oz(z,14,e,s,gg)){o0GC.wxVkey=1
var tKHC=_n('view')
_rz(z,tKHC,'style',15,e,s,gg)
var eLHC=_n('app-nodata')
_rz(z,eLHC,'text',16,e,s,gg)
_(tKHC,eLHC)
_(o0GC,tKHC)
}
b9GC.wxXCkey=1
b9GC.wxXCkey=3
o0GC.wxXCkey=1
o0GC.wxXCkey=3
_(o4GC,e8GC)
l5GC.wxXCkey=1
l5GC.wxXCkey=3
_(r,o4GC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_84";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/channel-component/channel-list/index.wxml'] = [$gwx_XC_84, './pages/club/component/channel-component/channel-list/index.wxml'];else __wxAppCode__['pages/club/component/channel-component/channel-list/index.wxml'] = $gwx_XC_84( './pages/club/component/channel-component/channel-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/club/component/channel-component/channel-list/index.wxss'] = setCssToHead([".",[1],"club-channel-list{position:relative}\n",],undefined,{path:"./pages/club/component/channel-component/channel-list/index.wxss"});
}