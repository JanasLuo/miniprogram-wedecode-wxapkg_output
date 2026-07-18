$gwx_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_85 || [];
function gz$gwx_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isGetPhoneButton']])
Z([3,'getFormId'])
Z([1,true])
Z([3,'onGetPhoneNumber'])
Z([3,'getPhoneButton'])
Z([3,'submit'])
Z([3,'getPhoneNumber'])
Z([3,'getPhoneUi'])
Z([3,'onNormalButtonTap'])
Z(z[2])
Z(z[4])
Z(z[5])
Z([3,'normalUi'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_85=true;
var x=['./pages/show/components/getphone-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_85_1()
var oR5C=_v()
_(r,oR5C)
if(_oz(z,0,e,s,gg)){oR5C.wxVkey=1
var cS5C=_mz(z,'form',['bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var oT5C=_mz(z,'button',['bindgetphonenumber',3,'class',1,'formType',2,'openType',3],[],e,s,gg)
var lU5C=_n('slot')
_rz(z,lU5C,'name',7,e,s,gg)
_(oT5C,lU5C)
_(cS5C,oT5C)
_(oR5C,cS5C)
}
else{oR5C.wxVkey=2
var aV5C=_mz(z,'form',['bindsubmit',8,'reportSubmit',1],[],e,s,gg)
var tW5C=_mz(z,'button',['class',10,'formType',1],[],e,s,gg)
var eX5C=_n('slot')
_rz(z,eX5C,'name',12,e,s,gg)
_(tW5C,eX5C)
_(aV5C,tW5C)
_(oR5C,aV5C)
}
oR5C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/getphone-button/index.wxml'] = [$gwx_XC_85, './pages/show/components/getphone-button/index.wxml'];else __wxAppCode__['pages/show/components/getphone-button/index.wxml'] = $gwx_XC_85( './pages/show/components/getphone-button/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/getphone-button/index.wxss'] = setCssToHead([".",[1],"getPhoneButton{background:0 0!important;border-radius:0!important;line-height:1!important;padding:0!important}\n.",[1],"getPhoneButton:after{border:none;border-radius:",[0,0],"}\n",],undefined,{path:"./pages/show/components/getphone-button/index.wxss"});
}