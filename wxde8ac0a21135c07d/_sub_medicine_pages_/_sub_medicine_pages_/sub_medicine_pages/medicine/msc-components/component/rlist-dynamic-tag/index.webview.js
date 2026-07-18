$gwx63_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_86 || [];
function gz$gwx63_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dynamic-tag-container'])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'constraintWidth']],[[2,'+'],[[2,'*'],[[7],[3,'constraintWidth']],[1,2]],[1,'rpx']],[1,'auto']],[3,';']])
Z([[2,'>'],[[6],[[7],[3,'tagsInfo']],[3,'length']],[1,0]])
Z([3,'dynamic-tag-list'])
Z([3,'lineIndex'])
Z([3,'lineTag'])
Z([[7],[3,'tagsInfo']])
Z([3,'index'])
Z([[2,'||'],[[2,'==='],[[7],[3,'numberOfLines']],[1,0]],[[2,'<'],[[7],[3,'lineIndex']],[[7],[3,'numberOfLines']]]])
Z([3,'line-tag-container'])
Z([[7],[3,'lineIndex']])
Z([[7],[3,'lineTag']])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'tagsInfo']],[3,'length']],[1,1]],[[2,'*'],[[7],[3,'lineSpace']],[1,2]],[1,0]],[3,'rpx; '],[[2,'?:'],[[7],[3,'constraintWidth']],[1,'overflow: hidden;'],[1,'flex-wrap: wrap;']]])
Z([3,'atomIndex'])
Z([3,'atomTag'])
Z(z[11])
Z(z[7])
Z([3,'atom-tag-item'])
Z([[7],[3,'atomIndex']])
Z([[7],[3,'atomTag']])
Z([a,[3,'float: left; width: '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'atomTag']],[3,'rule_id']],[1,3]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'atomTag']],[3,'system_type']],[1,'iOS']],[[2,'==='],[[6],[[7],[3,'atomTag']],[3,'system_type']],[1,'Android']]]],[1,'100%'],[1,'auto']],[3,'; '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'atomTag']],[3,'tbType']],[1,2]],[1,'flex-shrink: 1;'],[1,'']]])
Z([[2,'==='],[[7],[3,'atomIndex']],[1,0]])
Z([[7],[3,'lineSpace']])
Z(z[19])
Z([[7],[3,'tagSpace']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_86=true;
var x=['./sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_86_1()
var c21B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h31B=_v()
_(c21B,h31B)
if(_oz(z,2,e,s,gg)){h31B.wxVkey=1
var o41B=_n('view')
_rz(z,o41B,'class',3,e,s,gg)
var c51B=_v()
_(o41B,c51B)
var o61B=function(a81B,l71B,t91B,gg){
var bA2B=_v()
_(t91B,bA2B)
if(_oz(z,8,a81B,l71B,gg)){bA2B.wxVkey=1
var oB2B=_mz(z,'view',['class',9,'data-index',1,'data-item',2,'style',3],[],a81B,l71B,gg)
var xC2B=_v()
_(oB2B,xC2B)
var oD2B=function(cF2B,fE2B,hG2B,gg){
var cI2B=_mz(z,'view',['class',17,'data-index',1,'data-item',2,'style',3],[],cF2B,fE2B,gg)
var oJ2B=_mz(z,'atom-tag',['isFirst',21,'lineSpace',1,'tagData',2,'tagSpace',3],[],cF2B,fE2B,gg)
_(cI2B,oJ2B)
_(hG2B,cI2B)
return hG2B
}
xC2B.wxXCkey=4
_2z(z,15,oD2B,a81B,l71B,gg,xC2B,'atomTag','atomIndex','index')
_(bA2B,oB2B)
}
bA2B.wxXCkey=1
bA2B.wxXCkey=3
return t91B
}
c51B.wxXCkey=4
_2z(z,6,o61B,e,s,gg,c51B,'lineTag','lineIndex','index')
_(h31B,o41B)
}
h31B.wxXCkey=1
h31B.wxXCkey=3
_(r,c21B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxml'] = [$gwx63_XC_86, './sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxml'] = $gwx63_XC_86( './sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxss'] = setCssToHead([".",[1],"dynamic-tag-container{flex-direction:column}\n.",[1],"banner-img{border-radius:",[0,24],";height:",[0,178],";width:100%}\n.",[1],"dynamic-tag-list{flex-direction:column}\n.",[1],"atom-tag-item{flex-shrink:0}\n",],undefined,{path:"./sub_medicine_pages/medicine/msc-components/component/rlist-dynamic-tag/index.wxss"});
}