$gwx97_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_78 || [];
function gz$gwx97_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-passenger'])
Z([[2,'!'],[[6],[[7],[3,'refundTicket']],[3,'isShowRefundPass']]])
Z([3,'refund-passenger-btn'])
Z([3,'closeRefundPassHandler'])
Z([3,'btn-cancel'])
Z([3,'取消'])
Z([3,'refund-passenger-title'])
Z([3,'选择需要退票的乘车人'])
Z([3,'saveRefundPassHandler'])
Z([3,'btn-confirm'])
Z([3,'确认'])
Z([3,'refund-passenger-tips-info'])
Z([3,'*若您已换取纸质车票，请持乘车人有效身份证件原件到火车站售票窗口办理退票'])
Z([3,'passenger-list-content'])
Z([3,'true'])
Z([3,'ticket'])
Z([[6],[[7],[3,'refundTicket']],[3,'allRefundTickets']])
Z([3,'unique'])
Z([3,'selectRefundPassengerHandler'])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'ticket']],[3,'canNotReturnType']],[1,0]],[1,'can-not-refund passenger'],[1,'passenger']])
Z([[7],[3,'ticket']])
Z([3,'passenger-selected-option'])
Z([3,'passenger-checked'])
Z([[2,'?:'],[[6],[[7],[3,'ticket']],[3,'checked']],[1,'https://p0.meituan.net/travelcube/7d063a4633b47b2f266938328a4684ea562.png@36w_36h_80q'],[1,'https://p0.meituan.net/travelcube/0ece63fd5eb000a11c71010de54acb95336.png@36w_36h_80q']])
Z([3,'passenger-info-edit'])
Z([3,'passenger-info'])
Z([3,'passenger-name-type'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'ticket']],[3,'passenger_name']]])
Z([3,'type'])
Z([a,[[6],[[7],[3,'ticket']],[3,'ticket_type_name']]])
Z([3,'passenger-no'])
Z([3,'person-num'])
Z([a,[3,' '],[[6],[[7],[3,'ticket']],[3,'passenger_id_type_name']],[3,' '],[[6],[[7],[3,'ticket']],[3,'passenger_id_no']],[3,' ']])
Z(z[3])
Z([3,'refund-passenger-mask'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_78=true;
var x=['./train/pages/order-view/components/refund-passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_78_1()
var oH3B=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var xI3B=_n('view')
_rz(z,xI3B,'class',2,e,s,gg)
var oJ3B=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fK3B=_oz(z,5,e,s,gg)
_(oJ3B,fK3B)
_(xI3B,oJ3B)
var cL3B=_n('text')
_rz(z,cL3B,'class',6,e,s,gg)
var hM3B=_oz(z,7,e,s,gg)
_(cL3B,hM3B)
_(xI3B,cL3B)
var oN3B=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var cO3B=_oz(z,10,e,s,gg)
_(oN3B,cO3B)
_(xI3B,oN3B)
_(oH3B,xI3B)
var oP3B=_n('view')
_rz(z,oP3B,'class',11,e,s,gg)
var lQ3B=_oz(z,12,e,s,gg)
_(oP3B,lQ3B)
_(oH3B,oP3B)
var aR3B=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var tS3B=_v()
_(aR3B,tS3B)
var eT3B=function(oV3B,bU3B,xW3B,gg){
var fY3B=_mz(z,'view',['bindtap',18,'class',1,'data-ticket',2],[],oV3B,bU3B,gg)
var cZ3B=_n('view')
_rz(z,cZ3B,'class',21,oV3B,bU3B,gg)
var h13B=_mz(z,'image',['class',22,'src',1],[],oV3B,bU3B,gg)
_(cZ3B,h13B)
_(fY3B,cZ3B)
var o23B=_n('view')
_rz(z,o23B,'class',24,oV3B,bU3B,gg)
var c33B=_n('view')
_rz(z,c33B,'class',25,oV3B,bU3B,gg)
var o43B=_n('view')
_rz(z,o43B,'class',26,oV3B,bU3B,gg)
var l53B=_n('text')
_rz(z,l53B,'class',27,oV3B,bU3B,gg)
var a63B=_oz(z,28,oV3B,bU3B,gg)
_(l53B,a63B)
_(o43B,l53B)
var t73B=_n('text')
_rz(z,t73B,'class',29,oV3B,bU3B,gg)
var e83B=_oz(z,30,oV3B,bU3B,gg)
_(t73B,e83B)
_(o43B,t73B)
_(c33B,o43B)
var b93B=_n('view')
_rz(z,b93B,'class',31,oV3B,bU3B,gg)
var o03B=_n('text')
_rz(z,o03B,'class',32,oV3B,bU3B,gg)
var xA4B=_oz(z,33,oV3B,bU3B,gg)
_(o03B,xA4B)
_(b93B,o03B)
_(c33B,b93B)
_(o23B,c33B)
_(fY3B,o23B)
_(xW3B,fY3B)
return xW3B
}
tS3B.wxXCkey=4
_2z(z,16,eT3B,e,s,gg,tS3B,'ticket','index','unique')
_(oH3B,aR3B)
_(r,oH3B)
var oB4B=_mz(z,'view',['bindtap',34,'class',1,'hidden',2],[],e,s,gg)
_(r,oB4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = [$gwx97_XC_78, './train/pages/order-view/components/refund-passenger/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxml'] = $gwx97_XC_78( './train/pages/order-view/components/refund-passenger/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/components/refund-passenger/index.wxss'] = setCssToHead([".",[1],"refund-passenger-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:100}\n.",[1],"refund-passenger{background:#fff;bottom:0;left:0;position:fixed;width:100%;z-index:101}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn{color:#888;font-size:",[0,30],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"btn-cancel{float:left;width:15%}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"refund-passenger-title{color:#353535;font-size:",[0,34],";text-align:center}\n.",[1],"refund-passenger .",[1],"refund-passenger-btn .",[1],"btn-confirm{color:#f24e4c;float:right;width:15%}\n.",[1],"refund-passenger .",[1],"refund-passenger-tips-info{border-bottom:",[0,1]," solid #eee;border-top:",[0,1]," solid #eee;color:#888;font-size:",[0,24],";line-height:",[0,34],";padding:",[0,14]," ",[0,32],"}\n.",[1],"refund-passenger .",[1],"passenger-list-opr{border-bottom:",[0,1]," solid #eee;border-top:",[0,1]," solid #eee;box-sizing:border-box;color:#f24e4c;display:flex;height:",[0,96],";line-height:",[0,96],"}\n.",[1],"refund-passenger .",[1],"passenger-list-opr .",[1],"opr-btn{flex:1;font-size:",[0,34],";text-align:center}\n.",[1],"refund-passenger .",[1],"passenger-list-opr .",[1],"opr-btn .",[1],"icon-add{display:inline-block;height:",[0,36],";margin-right:",[0,12],";width:",[0,36],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content{max-height:",[0,528],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger{box-sizing:border-box;display:flex;height:",[0,132],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-selected-option{line-height:",[0,132],";text-align:center;width:",[0,100],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-selected-option .",[1],"passenger-checked{display:inline-block;height:",[0,36],";width:",[0,36],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger:not(:last-child) .",[1],"passenger-info-edit{border-bottom:1px solid #eee}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit{display:flex;flex:1}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info{flex:1}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type{margin-top:",[0,26],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type .",[1],"name{color:#000;font-size:",[0,30],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-name-type .",[1],"type{color:#888;font-size:",[0,26],";margin-left:",[0,12],"}\n.",[1],"refund-passenger .",[1],"passenger-list-content .",[1],"passenger .",[1],"passenger-info-edit .",[1],"passenger-info .",[1],"passenger-no{color:#888;font-size:",[0,26],";margin-top:",[0,12],"}\n",],undefined,{path:"./train/pages/order-view/components/refund-passenger/index.wxss"});
}