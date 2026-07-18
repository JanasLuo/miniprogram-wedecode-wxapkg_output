$gwx61_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_68 || [];
function gz$gwx61_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'area-field'])
Z([3,'_tic'])
Z([3,'_p'])
Z([a,[1,'city-address'],[3,' '],[[2,'?:'],[[2,'!=='],[[7],[3,'convertedVal']],[1,'']],[1,'black-field'],[1,'']]])
Z([[7],[3,'fieldStyle']])
Z([[8],'tap',[[8],'en',[1,'openAreaActionsheet']]])
Z([1,true])
Z(z[6])
Z([[7],[3,'fieldLabel']])
Z([[2,'?:'],[[6],[[7],[3,'fieldInfo']],[3,'feRequired']],[1,'省/市/区'],[1,'(选填)省/市/区']])
Z([[7],[3,'convertedVal']])
Z([3,'itemId'])
Z([[7],[3,'detailAddress']])
Z(z[6])
Z(z[1])
Z(z[2])
Z(z[4])
Z([[8],'input',[[8],'en',[1,'onAddrInput']]])
Z(z[3][2])
Z([[2,'?:'],[[6],[[7],[3,'fieldInfo']],[3,'feRequired']],[1,'门牌号、楼栋号、单元室等'],[1,'(选填)门牌号、楼栋号、单元室等']])
Z([3,'2'])
Z([[7],[3,'address']])
Z(z[1])
Z(z[2])
Z([3,'area-action-sheet'])
Z(z[6])
Z([[8],'close',[[8],'en',[1,'cancelSelectArea']]])
Z([[7],[3,'showSelectArea']])
Z([3,'10000'])
Z([[7],[3,'areaList']])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[9],[[8],'confirm',[[8],'en',[1,'confirmArea']]],[[8],'cancel',[[8],'en',[1,'cancelSelectArea']]]])
Z([[7],[3,'loadingArea']])
Z([[7],[3,'areaCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_68=true;
var x=['./packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_68_1()
var c4DB=_n('view')
_rz(z,c4DB,'class',0,e,s,gg)
var o6DB=_mz(z,'a',['bind:_init',1,'bind:tap',1,'class',2,'customStyle',3,'data-t',4,'disabled',5,'isLink',6,'label',7,'placeholder',8,'value',9],[],e,s,gg)
_(c4DB,o6DB)
var h5DB=_v()
_(c4DB,h5DB)
if(_oz(z,12,e,s,gg)){h5DB.wxVkey=1
var c7DB=_mz(z,'a',['autosize',13,'bind:_init',1,'bind:input',2,'customStyle',3,'data-t',4,'label',5,'placeholder',6,'rows',7,'value',8],[],e,s,gg)
_(h5DB,c7DB)
}
var o8DB=_mz(z,'b',['bind:_init',22,'bind:close',1,'class',2,'closeOnClickOverlay',3,'data-t',4,'show',5,'zIndex',6],[],e,s,gg)
var l9DB=_mz(z,'c',['areaList',29,'bind:_init',1,'bind:cancel',2,'bind:confirm',3,'data-t',4,'loading',5,'value',6],[],e,s,gg)
_(o8DB,l9DB)
_(c4DB,o8DB)
h5DB.wxXCkey=1
h5DB.wxXCkey=3
_(r,c4DB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxml'] = [$gwx61_XC_68, './packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxml'] = $gwx61_XC_68( './packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxss'] = setCssToHead([".",[1],"area-field .",[1],"black-field wx-input{color:#323233;-webkit-text-fill-color:#323233}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxss:1:26)",{path:"./packages/async-core/@y/dt/src/dc/regis-form/components/area-field/index.wxss"});
}