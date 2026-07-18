$gwx46_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_136 || [];
function gz$gwx46_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onActivated'])
Z([3,'onSuggestItemTap'])
Z([a,[3,'suggest-item-word br1_top '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'no-border'],[1,'']]])
Z([3,'suggest-text'])
Z([3,'item-left'])
Z([3,'#ccc'])
Z([3,'26'])
Z([3,'searchsmall'])
Z([3,'item-name'])
Z([[6],[[7],[3,'info']],[3,'words']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[1,0]],[1,1]])
Z([3,'ns'])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([a,[[7],[3,'item']]])
Z([3,'#696969'])
Z([3,'20'])
Z([3,'arrow-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_136=true;
var x=['./pepper/pages/search/components/suggestItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_136_1()
var fK7E=_n('mp-dom-exposure')
_rz(z,fK7E,'bindonActived',0,e,s,gg)
var cL7E=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hM7E=_n('view')
_rz(z,hM7E,'class',3,e,s,gg)
var oN7E=_n('view')
_rz(z,oN7E,'class',4,e,s,gg)
var cO7E=_mz(z,'mpIcon',['color',5,'size',1,'type',2],[],e,s,gg)
_(oN7E,cO7E)
var oP7E=_n('view')
_rz(z,oP7E,'class',8,e,s,gg)
var lQ7E=_v()
_(oP7E,lQ7E)
var aR7E=function(eT7E,tS7E,bU7E,gg){
var xW7E=_v()
_(bU7E,xW7E)
if(_oz(z,11,eT7E,tS7E,gg)){xW7E.wxVkey=1
var oX7E=_n('text')
_rz(z,oX7E,'class',12,eT7E,tS7E,gg)
var fY7E=_oz(z,13,eT7E,tS7E,gg)
_(oX7E,fY7E)
_(xW7E,oX7E)
}
else{xW7E.wxVkey=2
var cZ7E=_oz(z,14,eT7E,tS7E,gg)
_(xW7E,cZ7E)
}
xW7E.wxXCkey=1
return bU7E
}
lQ7E.wxXCkey=2
_2z(z,9,aR7E,e,s,gg,lQ7E,'item','index','index')
_(oN7E,oP7E)
_(hM7E,oN7E)
var h17E=_n('view')
var o27E=_mz(z,'mpIcon',['color',15,'size',1,'type',2],[],e,s,gg)
_(h17E,o27E)
_(hM7E,h17E)
_(cL7E,hM7E)
_(fK7E,cL7E)
_(r,fK7E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/search/components/suggestItem/index.wxml'] = [$gwx46_XC_136, './pepper/pages/search/components/suggestItem/index.wxml'];else __wxAppCode__['pepper/pages/search/components/suggestItem/index.wxml'] = $gwx46_XC_136( './pepper/pages/search/components/suggestItem/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/pages/search/components/suggestItem/index.wxss'] = setCssToHead([[2,"./pepper/common/commonWxss.wxss"],".",[1],"suggest-item-word{color:#222;font-size:",[0,28],";padding:",[0,25]," 0;width:100%}\n.",[1],"suggest-item-word.",[1],"no-border::before{border:0}\n.",[1],"suggest-item-word::before{border-top:1px solid #e1e1e1}\n.",[1],"suggest-text{display:flex;justify-content:space-between}\n.",[1],"item-left{align-items:center;display:flex;flex:1;margin-right:",[0,20],";overflow:hidden;padding-left:1px}\n.",[1],"item-name{flex-wrap:nowrap;margin-left:",[0,20],";max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"ns{color:#ff9600;font-weight:500}\n",],undefined,{path:"./pepper/pages/search/components/suggestItem/index.wxss"});
}