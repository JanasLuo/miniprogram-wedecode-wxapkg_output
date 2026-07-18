$gwx24_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_0 || [];
function gz$gwx24_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([3,'pingtai'])
Z([[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-btn'],[1,'collect-btn']])
Z([3,'submit'])
Z([a,[3,'collect-icon '],[[2,'?:'],[[7],[3,'bigIcon']],[1,'collect-icon-big'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-icon'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-icon'],[1,'']]]])
Z([[2,'?:'],[[7],[3,'isCollected']],[[7],[3,'activeCollectIcon']],[[7],[3,'defaultCollectIcon']]])
Z([a,[3,'collect-txt '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-txt'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-text'],[1,'']]]])
Z([a,[[2,'?:'],[[7],[3,'isCollected']],[1,'已收藏'],[1,'收藏']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_0=true;
var x=['./shopping/components/collection/collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var fE=_mz(z,'form',['bindsubmit',0,'data-source',1],[],e,s,gg)
var cF=_mz(z,'button',['class',2,'formType',1],[],e,s,gg)
var hG=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(cF,hG)
var oH=_n('text')
_rz(z,oH,'class',6,e,s,gg)
var cI=_oz(z,7,e,s,gg)
_(oH,cI)
_(cF,oH)
_(fE,cF)
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/collection/collection.wxml'] = [$gwx24_XC_0, './shopping/components/collection/collection.wxml'];else __wxAppCode__['shopping/components/collection/collection.wxml'] = $gwx24_XC_0( './shopping/components/collection/collection.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shopping/components/collection/collection.wxss'] = setCssToHead([".",[1],"collect-icon{display:block;height:",[0,48],";margin:0 auto;width:",[0,48],"}\n.",[1],"collect-txt{color:#333;display:block;font-size:",[0,20],";line-height:1.5}\n.",[1],"collect-btn{background:transparent;padding:0}\n.",[1],"bottom-collect-btn{background:transparent;color:#222}\n.",[1],"bottom-collect-text{font-family:PingFangSC-Regular;font-size:",[0,22],";margin:0 auto;width:",[0,100],"}\n.",[1],"bottom-collect-icon{display:inline-block}\n.",[1],"collect-btn:after,.",[1],"collect-btn:before{border:none}\n.",[1],"collect-icon-big{height:",[0,62],";width:",[0,62],"}\n.",[1],"side-bar-collect-icon{height:",[0,46],";width:",[0,46],"}\n.",[1],"side-bar-collect-txt{color:hsla(0,0%,100%,.8);font-size:",[0,20],";line-height:",[0,32],";margin-bottom:",[0,30],"}\n",],undefined,{path:"./shopping/components/collection/collection.wxss"});
}