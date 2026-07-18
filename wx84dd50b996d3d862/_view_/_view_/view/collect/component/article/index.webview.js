$gwx3_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
function gz$gwx3_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([3,'bindChange'])
Z([3,'list__box'])
Z([[7],[3,'items']])
Z([3,'id'])
Z([3,'itemClick'])
Z([3,'list__item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[2,'!'],[[7],[3,'isEditing']]])
Z([[6],[[7],[3,'item']],[3,'objid']])
Z([a,[3,'checkImg '],[[2,'?:'],[[7],[3,'isEditing']],[1,'checkImg--editing'],[1,'']]])
Z([a,[3,'/image/icon-checkbox-'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'light'],[1,'dark']],[3,'.png']])
Z([a,[3,'content '],[[2,'?:'],[[7],[3,'isEditing']],[1,'content--editing'],[1,'']]])
Z([3,'content__title-box'])
Z([3,'content__title'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'title']],[3,' ']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_25=true;
var x=['./view/collect/component/article/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_25_1()
var hI8=_v()
_(r,hI8)
if(_oz(z,0,e,s,gg)){hI8.wxVkey=1
var oJ8=_mz(z,'checkbox-group',['bindchange',1,'class',1],[],e,s,gg)
var cK8=_v()
_(oJ8,cK8)
var oL8=function(aN8,lM8,tO8,gg){
var bQ8=_mz(z,'label',['bindtap',5,'class',1,'data-item',2],[],aN8,lM8,gg)
var oR8=_mz(z,'checkbox',['hidden',-1,'checked',8,'disabled',1,'value',2],[],aN8,lM8,gg)
_(bQ8,oR8)
var xS8=_mz(z,'image',['class',11,'src',1],[],aN8,lM8,gg)
_(bQ8,xS8)
var oT8=_n('view')
_rz(z,oT8,'class',13,aN8,lM8,gg)
var fU8=_n('view')
_rz(z,fU8,'class',14,aN8,lM8,gg)
var cV8=_n('view')
_rz(z,cV8,'class',15,aN8,lM8,gg)
var hW8=_oz(z,16,aN8,lM8,gg)
_(cV8,hW8)
_(fU8,cV8)
_(oT8,fU8)
_(bQ8,oT8)
_(tO8,bQ8)
return tO8
}
cK8.wxXCkey=2
_2z(z,3,oL8,e,s,gg,cK8,'item','index','id')
_(hI8,oJ8)
}
else if(_oz(z,17,e,s,gg)){hI8.wxVkey=2
var oX8=_n('list-nodata')
_rz(z,oX8,'text',18,e,s,gg)
_(hI8,oX8)
}
hI8.wxXCkey=1
hI8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/article/index.wxml'] = [$gwx3_XC_25, './view/collect/component/article/index.wxml'];else __wxAppCode__['view/collect/component/article/index.wxml'] = $gwx3_XC_25( './view/collect/component/article/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/collect/component/article/index.wxss'] = setCssToHead([[2,"./view/collect/style.wxss"],],undefined,{path:"./view/collect/component/article/index.wxss"});
}