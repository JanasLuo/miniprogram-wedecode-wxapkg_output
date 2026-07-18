$gwx17_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_30 || [];
function gz$gwx17_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'page-container'])
Z([3,'trip-name'])
Z([3,'input'])
Z([[7],[3,'maxTripNameLength']])
Z([3,'请输入照片名称'])
Z([[7],[3,'tripName']])
Z([a,[3,'word '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'tripName']],[3,'length']],[[7],[3,'maxTripNameLength']]],[1,'beyond-max'],[1,'']]])
Z([a,[[2,'?:'],[[2,'>='],[[6],[[7],[3,'tripName']],[3,'length']],[[7],[3,'maxTripNameLength']]],[[7],[3,'maxTripNameLength']],[[6],[[7],[3,'tripName']],[3,'length']]]])
Z([a,[3,'/'],[[7],[3,'maxTripNameLength']]])
Z([3,'renameConfirm'])
Z([3,'btn-save'])
Z([[2,'==='],[[6],[[7],[3,'tripName']],[3,'length']],[1,0]])
Z([3,'hover'])
Z([3,'保存'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_30=true;
var x=['./modules/trails/pages/photodetail/photorename.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_30_1()
var hS5=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oT5=_n('view')
_rz(z,oT5,'class',2,e,s,gg)
var cU5=_mz(z,'input',['autoFocus',-1,'bindinput',3,'maxlength',1,'placeholder',2,'value',3],[],e,s,gg)
_(oT5,cU5)
var oV5=_n('view')
_rz(z,oV5,'class',7,e,s,gg)
var lW5=_n('text')
var aX5=_oz(z,8,e,s,gg)
_(lW5,aX5)
_(oV5,lW5)
var tY5=_n('text')
var eZ5=_oz(z,9,e,s,gg)
_(tY5,eZ5)
_(oV5,tY5)
_(oT5,oV5)
_(hS5,oT5)
var b15=_mz(z,'button',['bindtap',10,'class',1,'disabled',2,'hoverClass',3],[],e,s,gg)
var o25=_oz(z,14,e,s,gg)
_(b15,o25)
_(hS5,b15)
_(r,hS5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/photodetail/photorename.wxml'] = [$gwx17_XC_30, './modules/trails/pages/photodetail/photorename.wxml'];else __wxAppCode__['modules/trails/pages/photodetail/photorename.wxml'] = $gwx17_XC_30( './modules/trails/pages/photodetail/photorename.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/trails/pages/photodetail/photorename.wxss'] = setCssToHead([".",[1],"trip-name{padding:",[0,30],";position:relative}\nwx-input{background-color:#fff;border-radius:",[0,8],";box-shadow:0 ",[0,4]," ",[0,8]," ",[0,0]," rgba(0,0,0,.07);color:#4d4d4d;padding:",[0,30],";width:auto}\n.",[1],"word{bottom:",[0,34],";color:#888;position:absolute;right:",[0,50],"}\n.",[1],"beyond-max{color:#f84f4f}\n.",[1],"btn-save{background-color:rgba(74,137,255,.95);border-radius:",[0,44],";color:#fff;font-size:",[0,32],";font-weight:700;height:",[0,88],";line-height:",[0,88],";margin:0 ",[0,40],";width:calc(100vw - ",[0,80],")}\n.",[1],"btn-save[disabled]{background-color:#ddd!important;color:#fff!important}\n.",[1],"btn-save::after{border:0}\n.",[1],"hover{opacity:.7}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/trails/pages/photodetail/photorename.wxss:1:453)",{path:"./modules/trails/pages/photodetail/photorename.wxss"});
}