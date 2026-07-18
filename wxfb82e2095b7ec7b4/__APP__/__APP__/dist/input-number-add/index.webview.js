$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'i-class i-input-number i-input-number-size-'],[[7],[3,'size']]])
Z([3,'handleMinus'])
Z([a,[3,'i-input-number-minus '],[[2,'?:'],[[2,'<='],[[7],[3,'value']],[[7],[3,'min']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'<='],[[7],[3,'value']],[[7],[3,'min']]])
Z([3,'-'])
Z([3,'handleBlur'])
Z([a,[3,'i-input-number-text '],[[2,'?:'],[[2,'>='],[[7],[3,'min']],[[7],[3,'max']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'>='],[[7],[3,'min']],[[7],[3,'max']]])
Z([3,'number'])
Z([[7],[3,'value']])
Z([3,'handlePlus'])
Z([a,[3,'i-input-number-plus '],[[2,'?:'],[[2,'>='],[[7],[3,'value']],[[7],[3,'max']]],[1,'i-input-number-disabled'],[1,'']]])
Z([[2,'>='],[[7],[3,'value']],[[7],[3,'max']]])
Z([3,'+'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./dist/input-number-add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var h3G=_n('view')
_rz(z,h3G,'class',0,e,s,gg)
var o4G=_mz(z,'view',['bindtap',1,'class',1,'data-disabled',2],[],e,s,gg)
var c5G=_oz(z,4,e,s,gg)
_(o4G,c5G)
_(h3G,o4G)
var o6G=_mz(z,'input',['bindblur',5,'class',1,'disabled',2,'type',3,'value',4],[],e,s,gg)
_(h3G,o6G)
var l7G=_mz(z,'view',['bindtap',10,'class',1,'data-disabled',2],[],e,s,gg)
var a8G=_oz(z,13,e,s,gg)
_(l7G,a8G)
_(h3G,l7G)
_(r,h3G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/input-number-add/index.wxml'] = [$gwx_XC_17, './dist/input-number-add/index.wxml'];else __wxAppCode__['dist/input-number-add/index.wxml'] = $gwx_XC_17( './dist/input-number-add/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/input-number-add/index.wxss'] = setCssToHead([".",[1],"i-input-number{-webkit-align-items:center;align-items:center;color:#495060;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.",[1],"i-input-number-minus{border:",[0,1]," solid #deaf80;border-radius:",[0,4]," 0 0 ",[0,4],"}\n.",[1],"i-input-number-minus,.",[1],"i-input-number-plus{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#deaf80;display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,40],";height:",[0,60],";-webkit-justify-content:center;justify-content:center;min-width:",[0,60],";text-align:center}\n.",[1],"i-input-number-plus{border:",[0,1]," solid #deaf80;border-radius:0 ",[0,4]," ",[0,4]," 0}\n.",[1],"i-input-number-text{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #dddee1;border-top:",[0,1]," solid #dddee1;box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,24],";height:",[0,60],";-webkit-justify-content:center;justify-content:center;min-height:auto;text-align:center;width:",[0,80],"}\n.",[1],"i-input-number-disabled{background:#f7f7f7;border-color:#dddee1;color:#bbbec4}\n",],undefined,{path:"./dist/input-number-add/index.wxss"});
}