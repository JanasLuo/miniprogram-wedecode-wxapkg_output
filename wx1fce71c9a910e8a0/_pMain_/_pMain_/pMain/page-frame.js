var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pMain/components/lc-banner/lc-banner.json'] = {"component":true,"usingComponents":{"welcome-lc-swiper":"/pMain/components/lc-swiper/lc-swiper"}};
		__wxAppCode__['pMain/components/lc-header/lc-header.json'] = {"usingComponents":{},"component":true};
		__wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-scan/lc-scan.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-slogan/lc-slogan.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-swiper/lc-swiper.json'] = {"usingComponents":{},"component":true};
		__wxAppCode__['pMain/result/result.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#F7F7F7","usingComponents":{"lc-half-screen-ad":"/components/lc-half-screen-ad/lc-half-screen-ad"}};
		__wxAppCode__['pMain/welcome/welcome.json'] = {"navigationBarTitleText":"扫呗支付","navigationStyle":"custom","usingComponents":{"welcome-lc-header":"/pMain/components/lc-header/lc-header","welcome-lc-banner":"/pMain/components/lc-banner/lc-banner","welcome-lc-member-entrance":"/pMain/components/lc-member-entrance/lc-member-entrance","welcome-lc-scan":"/pMain/components/lc-scan/lc-scan","welcome-lc-recruit-link":"/pMain/components/lc-recruit-link/lc-recruit-link","welcome-lc-slogan":"/pMain/components/lc-slogan/lc-slogan"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pMain/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pMain/');$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner data-v-909113d0'])
Z([3,'none'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[3])
Z([3,'0'])
Z([3,'data-v-909113d0'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'onClick']]]]]]]],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'swipeChange']]]]]]]]])
Z([3,'800'])
Z([3,'280'])
Z([[7],[3,'swipers']])
Z([3,'b0061e94-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./pMain/components/lc-banner/lc-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'welcome-lc-swiper',['bgColor',1,'bind:__l',1,'bind:change',2,'bind:click',3,'borderRadius',4,'class',5,'data-event-opts',6,'duration',7,'height',8,'list',9,'vueId',10],[],e,s,gg)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-banner/lc-banner.wxml'] = [$gwx1_XC_0, './pMain/components/lc-banner/lc-banner.wxml'];else __wxAppCode__['pMain/components/lc-banner/lc-banner.wxml'] = $gwx1_XC_0( './pMain/components/lc-banner/lc-banner.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-banner/lc-banner.wxss'] = setCssToHead([".",[1],"lc-banner.",[1],"data-v-909113d0{margin:0 auto;width:",[0,750],"}\n",],undefined,{path:"./pMain/components/lc-banner/lc-banner.wxss"});
}$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-header data-v-1b855128'])
Z([3,'header data-v-1b855128'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'customBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background:'],[[7],[3,'bgColor']]],[1,';']]])
Z([3,'bs_bb pt_r data-v-1b855128'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'titleBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'line-height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'titleBarHeight']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'statusBarHeight']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'fontColor']]],[1,';']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'backType']],[1,'none']],[[6],[[7],[3,'config']],[3,'imgBaseUrl']]])
Z([3,'__e'])
Z([3,'header-icon data-v-1b855128'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'back']]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'titleBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'statusBarHeight']],[1,'px']]],[1,';']]])
Z([[2,'=='],[[7],[3,'backType']],[1,'home']])
Z(z[6])
Z([3,'home data-v-1b855128'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'home']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'common/back_home.png?a']])
Z([3,'back data-v-1b855128'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'common/back_']],[[7],[3,'backType']]],[1,'.png']])
Z([3,'header-left'])
Z([3,'fs_36 ta_c fw data-v-1b855128'])
Z([a,[[2,'||'],[[7],[3,'title']],[1,'']]])
Z([[7],[3,'needGap']])
Z([3,'gap data-v-1b855128'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'customBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background:'],[1,'transparent']],[1,';']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./pMain/components/lc-header/lc-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var fE=_n('view')
_rz(z,fE,'class',0,e,s,gg)
var hG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,5,e,s,gg)){cI.wxVkey=1
var oJ=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'image',['catchtap',11,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(lK,aL)
}
else{lK.wxVkey=2
var tM=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(lK,tM)
}
lK.wxXCkey=1
_(cI,oJ)
}
var eN=_n('slot')
_rz(z,eN,'name',17,e,s,gg)
_(oH,eN)
var bO=_n('view')
_rz(z,bO,'class',18,e,s,gg)
var oP=_oz(z,19,e,s,gg)
_(bO,oP)
_(oH,bO)
cI.wxXCkey=1
_(hG,oH)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,20,e,s,gg)){cF.wxVkey=1
var xQ=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
_(cF,xQ)
}
cF.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-header/lc-header.wxml'] = [$gwx1_XC_1, './pMain/components/lc-header/lc-header.wxml'];else __wxAppCode__['pMain/components/lc-header/lc-header.wxml'] = $gwx1_XC_1( './pMain/components/lc-header/lc-header.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-header/lc-header.wxss'] = setCssToHead([".",[1],"header.",[1],"data-v-1b855128{left:0;overflow:hidden;position:fixed;top:0;width:100vw;z-index:99}\n.",[1],"header-icon.",[1],"data-v-1b855128{box-sizing:border-box;display:-webkit-box;display:-webkit-flex;display:flex;left:0;padding-top:",[0,4],";position:absolute;top:0;width:",[0,98],"}\n.",[1],"back.",[1],"data-v-1b855128{height:",[0,48],";margin:auto;width:",[0,24],"}\n.",[1],"home.",[1],"data-v-1b855128{height:",[0,50],";margin:auto;width:",[0,50],"}\n.",[1],"bs_bb.",[1],"data-v-1b855128{box-sizing:border-box}\n.",[1],"pt_r.",[1],"data-v-1b855128{position:relative}\n.",[1],"fs_36.",[1],"data-v-1b855128{font-size:",[0,36],"}\n.",[1],"ta_c.",[1],"data-v-1b855128{text-align:center}\n.",[1],"fw.",[1],"data-v-1b855128{font-weight:700}\n",],undefined,{path:"./pMain/components/lc-header/lc-header.wxss"});
}$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-member-entrance data-v-16f18265'])
Z([3,'content data-v-16f18265'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'members']])
Z(z[2])
Z([3,'__e'])
Z([3,'row_c_c data-v-16f18265'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'jump']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'members']],[1,'']],[[7],[3,'index']]],[1,'key']]]]]]]]]]]]]]])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
Z([3,'icon _img data-v-16f18265'])
Z([[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[[6],[[7],[3,'item']],[3,'img']]])
Z([3,'data-v-16f18265'])
Z([3,'title data-v-16f18265'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'value data-v-16f18265'])
Z([a,[[2,'+'],[[6],[[7],[3,'item']],[3,'count']],[1,'张']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./pMain/components/lc-member-entrance/lc-member-entrance.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var fS=_n('view')
_rz(z,fS,'class',0,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',1,e,s,gg)
var hU=_v()
_(cT,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2],[],oX,cW,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,9,oX,cW,gg)){e2.wxVkey=1
var b3=_mz(z,'image',['alt',-1,'class',10,'src',1],[],oX,cW,gg)
_(e2,b3)
}
var o4=_n('view')
_rz(z,o4,'class',12,oX,cW,gg)
var x5=_n('view')
_rz(z,x5,'class',13,oX,cW,gg)
var o6=_oz(z,14,oX,cW,gg)
_(x5,o6)
_(o4,x5)
var f7=_n('view')
_rz(z,f7,'class',15,oX,cW,gg)
var c8=_oz(z,16,oX,cW,gg)
_(f7,c8)
_(o4,f7)
_(t1,o4)
e2.wxXCkey=1
_(lY,t1)
return lY
}
hU.wxXCkey=2
_2z(z,4,oV,e,s,gg,hU,'item','index','index')
_(fS,cT)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.wxml'] = [$gwx1_XC_2, './pMain/components/lc-member-entrance/lc-member-entrance.wxml'];else __wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.wxml'] = $gwx1_XC_2( './pMain/components/lc-member-entrance/lc-member-entrance.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.wxss'] = setCssToHead([".",[1],"fs0.",[1],"data-v-16f18265{font-size:",[0,0],"!important}\n.",[1],"fs12.",[1],"data-v-16f18265{font-size:",[0,12],"!important}\n.",[1],"fs16.",[1],"data-v-16f18265{font-size:",[0,16],"!important}\n.",[1],"fs20.",[1],"data-v-16f18265{font-size:",[0,20],"!important}\n.",[1],"fs24.",[1],"data-v-16f18265{font-size:",[0,24],"!important}\n.",[1],"fs28.",[1],"data-v-16f18265{font-size:",[0,28],"!important}\n.",[1],"fs32.",[1],"data-v-16f18265{font-size:",[0,32],"!important}\n.",[1],"fs36.",[1],"data-v-16f18265{font-size:",[0,36],"!important}\n.",[1],"fs40.",[1],"data-v-16f18265{font-size:",[0,40],"!important}\n.",[1],"fs44.",[1],"data-v-16f18265{font-size:",[0,44],"!important}\n.",[1],"fs48.",[1],"data-v-16f18265{font-size:",[0,48],"!important}\n.",[1],"fs56.",[1],"data-v-16f18265{font-size:",[0,56],"!important}\n.",[1],"fs72.",[1],"data-v-16f18265{font-size:",[0,72],"!important}\n.",[1],"lc-member-entrance.",[1],"data-v-16f18265{margin-bottom:",[0,64],";margin-top:",[0,56],";padding-left:",[0,64],";padding-right:",[0,64],"}\n.",[1],"lc-member-entrance .",[1],"content.",[1],"data-v-16f18265{-webkit-box-align:center;-webkit-box-pack:justify;-webkit-align-items:center;align-items:center;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"lc-member-entrance .",[1],"content .",[1],"icon.",[1],"data-v-16f18265{height:",[0,96],";margin-right:",[0,24],";width:",[0,96],"}\n.",[1],"lc-member-entrance .",[1],"content .",[1],"title.",[1],"data-v-16f18265{color:#333;font-size:",[0,32],";font-weight:700}\n.",[1],"lc-member-entrance .",[1],"content .",[1],"value.",[1],"data-v-16f18265{color:#333;font-size:",[0,28],";margin-top:",[0,4],"}\n.",[1],"lc-member-entrance .",[1],"row_c_c.",[1],"data-v-16f18265{-webkit-box-align:center;-webkit-box-pack:center;-webkit-align-items:center;align-items:center;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n",],undefined,{path:"./pMain/components/lc-member-entrance/lc-member-entrance.wxss"});
}$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-recruit-link data-v-6f55768e'])
Z([3,'__e'])
Z([3,'tip data-v-6f55768e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'zhaoMu']]]]]]]]])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
Z([3,'_img data-v-6f55768e'])
Z([[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'welcome/icon_partners.png']])
Z([3,'申请办理扫呗收款'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./pMain/components/lc-recruit-link/lc-recruit-link.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var o0=_n('view')
_rz(z,o0,'class',0,e,s,gg)
var cAB=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,4,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oBB,lCB)
}
var aDB=_oz(z,7,e,s,gg)
_(cAB,aDB)
oBB.wxXCkey=1
_(o0,cAB)
_(r,o0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.wxml'] = [$gwx1_XC_3, './pMain/components/lc-recruit-link/lc-recruit-link.wxml'];else __wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.wxml'] = $gwx1_XC_3( './pMain/components/lc-recruit-link/lc-recruit-link.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.wxss'] = setCssToHead([".",[1],"fs0.",[1],"data-v-6f55768e{font-size:",[0,0],"!important}\n.",[1],"fs12.",[1],"data-v-6f55768e{font-size:",[0,12],"!important}\n.",[1],"fs16.",[1],"data-v-6f55768e{font-size:",[0,16],"!important}\n.",[1],"fs20.",[1],"data-v-6f55768e{font-size:",[0,20],"!important}\n.",[1],"fs24.",[1],"data-v-6f55768e{font-size:",[0,24],"!important}\n.",[1],"fs28.",[1],"data-v-6f55768e{font-size:",[0,28],"!important}\n.",[1],"fs32.",[1],"data-v-6f55768e{font-size:",[0,32],"!important}\n.",[1],"fs36.",[1],"data-v-6f55768e{font-size:",[0,36],"!important}\n.",[1],"fs40.",[1],"data-v-6f55768e{font-size:",[0,40],"!important}\n.",[1],"fs44.",[1],"data-v-6f55768e{font-size:",[0,44],"!important}\n.",[1],"fs48.",[1],"data-v-6f55768e{font-size:",[0,48],"!important}\n.",[1],"fs56.",[1],"data-v-6f55768e{font-size:",[0,56],"!important}\n.",[1],"fs72.",[1],"data-v-6f55768e{font-size:",[0,72],"!important}\n.",[1],"lc-recruit-link .",[1],"tip.",[1],"data-v-6f55768e{color:#0c92ff;font-size:",[0,24],";text-align:center;text-decoration:underline;width:100%}\n.",[1],"lc-recruit-link .",[1],"tip .",[1],"_img.",[1],"data-v-6f55768e{height:",[0,28],";margin:0 ",[0,8]," 0 0;vertical-align:",[0,-6],";width:",[0,28],"}\n",],undefined,{path:"./pMain/components/lc-recruit-link/lc-recruit-link.wxss"});
}$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-scan data-v-19240725'])
Z([3,'data-v-19240725'])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
Z([3,'bg_scan _img data-v-19240725'])
Z([[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'welcome/bg_scan.png']])
Z([3,'fs24 c_9 mg-t_10 data-v-19240725'])
Z([3,'点击下方'])
Z([3,'c_0C92FF _span data-v-19240725'])
Z([3,'「扫一扫」'])
Z([3,'按钮扫描商家二维码进行支付'])
Z([3,'__e'])
Z([3,'btn data-v-19240725'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'scan']]]]]]]]])
Z(z[2])
Z([3,'icon_scan _img data-v-19240725'])
Z([[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'welcome/icon_scan.png']])
Z([3,'text data-v-19240725'])
Z([3,'扫一扫'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./pMain/components/lc-scan/lc-scan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var eFB=_n('view')
_rz(z,eFB,'class',0,e,s,gg)
var bGB=_n('view')
_rz(z,bGB,'class',1,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
var xIB=_mz(z,'image',['alt',-1,'class',3,'src',1],[],e,s,gg)
_(oHB,xIB)
}
var oJB=_n('view')
_rz(z,oJB,'class',5,e,s,gg)
var fKB=_oz(z,6,e,s,gg)
_(oJB,fKB)
var cLB=_n('label')
_rz(z,cLB,'class',7,e,s,gg)
var hMB=_oz(z,8,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
var oNB=_oz(z,9,e,s,gg)
_(oJB,oNB)
_(bGB,oJB)
var cOB=_mz(z,'view',['bindtap',10,'class',1,'data-event-opts',2],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,13,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'image',['alt',-1,'class',14,'src',1],[],e,s,gg)
_(oPB,lQB)
}
var aRB=_n('view')
_rz(z,aRB,'class',16,e,s,gg)
var tSB=_oz(z,17,e,s,gg)
_(aRB,tSB)
_(cOB,aRB)
oPB.wxXCkey=1
_(bGB,cOB)
oHB.wxXCkey=1
_(eFB,bGB)
_(r,eFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-scan/lc-scan.wxml'] = [$gwx1_XC_4, './pMain/components/lc-scan/lc-scan.wxml'];else __wxAppCode__['pMain/components/lc-scan/lc-scan.wxml'] = $gwx1_XC_4( './pMain/components/lc-scan/lc-scan.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-scan/lc-scan.wxss'] = setCssToHead([".",[1],"fs0.",[1],"data-v-19240725{font-size:",[0,0],"!important}\n.",[1],"fs12.",[1],"data-v-19240725{font-size:",[0,12],"!important}\n.",[1],"fs16.",[1],"data-v-19240725{font-size:",[0,16],"!important}\n.",[1],"fs20.",[1],"data-v-19240725{font-size:",[0,20],"!important}\n.",[1],"fs24.",[1],"data-v-19240725{font-size:",[0,24],"!important}\n.",[1],"fs28.",[1],"data-v-19240725{font-size:",[0,28],"!important}\n.",[1],"fs32.",[1],"data-v-19240725{font-size:",[0,32],"!important}\n.",[1],"fs36.",[1],"data-v-19240725{font-size:",[0,36],"!important}\n.",[1],"fs40.",[1],"data-v-19240725{font-size:",[0,40],"!important}\n.",[1],"fs44.",[1],"data-v-19240725{font-size:",[0,44],"!important}\n.",[1],"fs48.",[1],"data-v-19240725{font-size:",[0,48],"!important}\n.",[1],"fs56.",[1],"data-v-19240725{font-size:",[0,56],"!important}\n.",[1],"fs72.",[1],"data-v-19240725{font-size:",[0,72],"!important}\n.",[1],"lc-scan.",[1],"data-v-19240725{text-align:center}\n.",[1],"lc-scan .",[1],"bg_scan.",[1],"data-v-19240725{height:",[0,522],";width:",[0,670],"}\n.",[1],"lc-scan .",[1],"btn.",[1],"data-v-19240725{-webkit-box-align:center;-webkit-box-pack:center;-webkit-align-items:center;align-items:center;background:-webkit-linear-gradient(135deg,#0c92ff,#17c0ff);background:linear-gradient(315deg,#0c92ff,#17c0ff);border-radius:",[0,16],";display:-webkit-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin:",[0,48]," ",[0,64]," ",[0,64]," ",[0,66],";padding-bottom:",[0,22],";padding-top:",[0,22],"}\n.",[1],"lc-scan .",[1],"btn .",[1],"icon_scan.",[1],"data-v-19240725{height:",[0,48],";margin-right:",[0,8],";position:relative;top:",[0,2],";width:",[0,48],"}\n.",[1],"lc-scan .",[1],"btn .",[1],"text.",[1],"data-v-19240725{color:#fff;font-size:",[0,32],";font-weight:700}\n.",[1],"lc-scan .",[1],"c_0C92FF.",[1],"data-v-19240725{color:#0c92ff}\n.",[1],"lc-scan .",[1],"c_9.",[1],"data-v-19240725{color:#999}\n.",[1],"lc-scan .",[1],"mg-t_10.",[1],"data-v-19240725{margin-top:",[0,10],"}\n",],undefined,{path:"./pMain/components/lc-scan/lc-scan.wxss"});
}$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-slogan data-v-0a903faa'])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
Z([3,'slogan data-v-0a903faa'])
Z([3,'aspectFit'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[1,'lcpay_slogan_new']],[[7],[3,'sloganNum']]],[1,'.png?v\x3d123']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./pMain/components/lc-slogan/lc-slogan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var bUB=_n('view')
_rz(z,bUB,'class',0,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,1,e,s,gg)){oVB.wxVkey=1
var xWB=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(oVB,xWB)
}
oVB.wxXCkey=1
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-slogan/lc-slogan.wxml'] = [$gwx1_XC_5, './pMain/components/lc-slogan/lc-slogan.wxml'];else __wxAppCode__['pMain/components/lc-slogan/lc-slogan.wxml'] = $gwx1_XC_5( './pMain/components/lc-slogan/lc-slogan.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-slogan/lc-slogan.wxss'] = setCssToHead([".",[1],"fs0.",[1],"data-v-0a903faa{font-size:",[0,0],"!important}\n.",[1],"fs12.",[1],"data-v-0a903faa{font-size:",[0,12],"!important}\n.",[1],"fs16.",[1],"data-v-0a903faa{font-size:",[0,16],"!important}\n.",[1],"fs20.",[1],"data-v-0a903faa{font-size:",[0,20],"!important}\n.",[1],"fs24.",[1],"data-v-0a903faa{font-size:",[0,24],"!important}\n.",[1],"fs28.",[1],"data-v-0a903faa{font-size:",[0,28],"!important}\n.",[1],"fs32.",[1],"data-v-0a903faa{font-size:",[0,32],"!important}\n.",[1],"fs36.",[1],"data-v-0a903faa{font-size:",[0,36],"!important}\n.",[1],"fs40.",[1],"data-v-0a903faa{font-size:",[0,40],"!important}\n.",[1],"fs44.",[1],"data-v-0a903faa{font-size:",[0,44],"!important}\n.",[1],"fs48.",[1],"data-v-0a903faa{font-size:",[0,48],"!important}\n.",[1],"fs56.",[1],"data-v-0a903faa{font-size:",[0,56],"!important}\n.",[1],"fs72.",[1],"data-v-0a903faa{font-size:",[0,72],"!important}\n.",[1],"lc-slogan.",[1],"data-v-0a903faa{font-size:",[0,24],";margin-top:",[0,72],";width:100%}\n.",[1],"lc-slogan .",[1],"slogan.",[1],"data-v-0a903faa{display:block;height:",[0,30],";margin:",[0,20]," auto 0;padding-bottom:",[0,48],"}\n",],undefined,{path:"./pMain/components/lc-slogan/lc-slogan.wxss"});
}$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'u-swiper-wrap data-v-235751ea'])
Z([[2,'+'],[[2,'+'],[1,'border-radius:'],[[2,'+'],[[7],[3,'borderRadius']],[1,'rpx']]],[1,';']])
Z([[7],[3,'autoplay']])
Z([3,'__e'])
Z(z[3])
Z([[7],[3,'circular']])
Z([3,'data-v-235751ea'])
Z([[7],[3,'elCurrent']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'animationfinish']],[[4],[[5],[[4],[[5],[[5],[1,'animationfinish']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'duration']])
Z([[7],[3,'interval']])
Z([[2,'?:'],[[7],[3,'effect3d']],[[2,'+'],[[7],[3,'effect3dPreviousMargin']],[1,'rpx']],[1,'0']])
Z(z[11])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'bgColor']]],[1,';']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[14])
Z([3,'u-swiper-item data-v-235751ea'])
Z(z[3])
Z([[4],[[5],[[5],[[5],[1,'u-list-image-wrap']],[1,'data-v-235751ea']],[[2,'?:'],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]],[1,'u-list-scale'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'listClick']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'border-radius:'],[[2,'+'],[[7],[3,'borderRadius']],[1,'rpx']]],[1,';']],[[2,'+'],[[2,'+'],[1,'transform:'],[[2,'?:'],[[2,'&&'],[[7],[3,'effect3d']],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]]],[1,'scaleY(0.9)'],[1,'scaleY(1)']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'margin:'],[[2,'?:'],[[2,'&&'],[[7],[3,'effect3d']],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]]],[1,'0 20rpx'],[1,0]]],[1,';']]])
Z([3,'u-swiper-image data-v-235751ea'])
Z([1,true])
Z([[7],[3,'imgMode']])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[[7],[3,'name']]],[[6],[[7],[3,'item']],[3,'$orig']]])
Z([[2,'&&'],[[7],[3,'title']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]])
Z([3,'u-swiper-title u-line-1 data-v-235751ea'])
Z([[6],[[7],[3,'item']],[3,'s0']])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]],[1,'']]])
Z([3,'u-swiper-indicator data-v-235751ea'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topLeft']],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topCenter']]],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topRight']]],[1,'16rpx'],[1,'auto']]],[1,';']],[[2,'+'],[[2,'+'],[1,'bottom:'],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomLeft']],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomCenter']]],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomRight']]],[1,'16rpx'],[1,'auto']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'justify-content:'],[[7],[3,'justifyContent']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'padding:'],[[2,'+'],[1,'0 '],[[2,'?:'],[[7],[3,'effect3d']],[1,'0'],[1,'0']]]],[1,';']]])
Z([[2,'=='],[[7],[3,'mode']],[1,'rect']])
Z(z[6])
Z(z[14])
Z(z[15])
Z([[7],[3,'list']])
Z(z[14])
Z([[4],[[5],[[5],[[5],[1,'u-indicator-item-rect']],[1,'data-v-235751ea']],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'uCurrent']]],[1,'u-indicator-item-rect-active'],[1,'']]]])
Z([[2,'=='],[[7],[3,'mode']],[1,'dot']])
Z(z[6])
Z(z[14])
Z(z[15])
Z(z[37])
Z(z[14])
Z([[4],[[5],[[5],[[5],[1,'u-indicator-item-dot']],[1,'data-v-235751ea']],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'uCurrent']]],[1,'u-indicator-item-dot-active'],[1,'']]]])
Z([[2,'=='],[[7],[3,'mode']],[1,'round']])
Z(z[6])
Z(z[14])
Z(z[15])
Z(z[37])
Z(z[14])
Z([[4],[[5],[[5],[[5],[1,'u-indicator-item-round']],[1,'data-v-235751ea']],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'uCurrent']]],[1,'u-indicator-item-round-active'],[1,'']]]])
Z([[2,'=='],[[7],[3,'mode']],[1,'number']])
Z(z[6])
Z([3,'u-indicator-item-number data-v-235751ea'])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'uCurrent']],[1,1]],[1,'/']],[[6],[[7],[3,'list']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./pMain/components/lc-swiper/lc-swiper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var fYB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cZB=_mz(z,'swiper',['autoplay',2,'bindanimationfinish',1,'bindchange',2,'circular',3,'class',4,'current',5,'data-event-opts',6,'duration',7,'interval',8,'nextMargin',9,'previousMargin',10,'style',11],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('swiper-item')
_rz(z,t7B,'class',18,o4B,c3B,gg)
var e8B=_mz(z,'view',['catchtap',19,'class',1,'data-event-opts',2,'style',3],[],o4B,c3B,gg)
var o0B=_mz(z,'image',['class',23,'lazyLoad',1,'mode',2,'src',3],[],o4B,c3B,gg)
_(e8B,o0B)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,27,o4B,c3B,gg)){b9B.wxVkey=1
var xAC=_mz(z,'view',['class',28,'style',1],[],o4B,c3B,gg)
var oBC=_oz(z,30,o4B,c3B,gg)
_(xAC,oBC)
_(b9B,xAC)
}
b9B.wxXCkey=1
_(t7B,e8B)
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,16,o2B,e,s,gg,h1B,'item','index','index')
_(fYB,cZB)
var fCC=_mz(z,'view',['class',31,'style',1],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,33,e,s,gg)){cDC.wxVkey=1
var oHC=_v()
_(cDC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_n('view')
_rz(z,oNC,'class',39,tKC,aJC,gg)
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,37,lIC,e,s,gg,oHC,'item','index','index')
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,40,e,s,gg)){hEC.wxVkey=1
var xOC=_v()
_(hEC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_n('view')
_rz(z,cUC,'class',46,cRC,fQC,gg)
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=2
_2z(z,44,oPC,e,s,gg,xOC,'item','index','index')
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,47,e,s,gg)){oFC.wxVkey=1
var oVC=_v()
_(oFC,oVC)
var lWC=function(tYC,aXC,eZC,gg){
var o2C=_n('view')
_rz(z,o2C,'class',53,tYC,aXC,gg)
_(eZC,o2C)
return eZC
}
oVC.wxXCkey=2
_2z(z,51,lWC,e,s,gg,oVC,'item','index','index')
}
var cGC=_v()
_(fCC,cGC)
if(_oz(z,54,e,s,gg)){cGC.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',56,e,s,gg)
var o4C=_oz(z,57,e,s,gg)
_(x3C,o4C)
_(cGC,x3C)
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
_(fYB,fCC)
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-swiper/lc-swiper.wxml'] = [$gwx1_XC_6, './pMain/components/lc-swiper/lc-swiper.wxml'];else __wxAppCode__['pMain/components/lc-swiper/lc-swiper.wxml'] = $gwx1_XC_6( './pMain/components/lc-swiper/lc-swiper.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/components/lc-swiper/lc-swiper.wxss'] = setCssToHead([".",[1],"u-swiper-wrap.",[1],"data-v-235751ea{overflow:hidden;position:relative;-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"u-swiper-image.",[1],"data-v-235751ea{display:block;height:100%;width:100%;will-change:transform}\n.",[1],"u-swiper-indicator.",[1],"data-v-235751ea{-webkit-box-orient:horizontal;-webkit-box-direction:normal;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;padding:0 ",[0,24],";position:absolute;width:100%;z-index:1}\n.",[1],"u-indicator-item-rect.",[1],"data-v-235751ea{background-color:rgba(0,0,0,.3);height:",[0,8],";margin:0 ",[0,6],";-webkit-transition:all .5s;transition:all .5s;width:",[0,26],"}\n.",[1],"u-indicator-item-rect-active.",[1],"data-v-235751ea{background-color:hsla(0,0%,100%,.8)}\n.",[1],"u-indicator-item-dot.",[1],"data-v-235751ea{background-color:rgba(0,0,0,.3);border-radius:",[0,20],";height:",[0,14],";margin:0 ",[0,6],";-webkit-transition:all .5s;transition:all .5s;width:",[0,14],"}\n.",[1],"u-indicator-item-dot-active.",[1],"data-v-235751ea{background-color:hsla(0,0%,100%,.8)}\n.",[1],"u-indicator-item-round.",[1],"data-v-235751ea{background-color:#cae5fd;border-radius:",[0,20],";height:",[0,12],";margin:0 ",[0,6],";-webkit-transition:all .5s;transition:all .5s;width:",[0,12],"}\n.",[1],"u-indicator-item-round-active.",[1],"data-v-235751ea{background-color:#0c92ff;width:",[0,24],"}\n.",[1],"u-indicator-item-number.",[1],"data-v-235751ea{background-color:rgba(0,0,0,.3);border-radius:",[0,100],";color:hsla(0,0%,100%,.8);font-size:",[0,26],";line-height:1;padding:",[0,6]," ",[0,16],"}\n.",[1],"u-list-scale.",[1],"data-v-235751ea{-webkit-transform-origin:center center;transform-origin:center center}\n.",[1],"u-list-image-wrap.",[1],"data-v-235751ea{-webkit-box-flex:1;box-sizing:initial;-webkit-flex:1;flex:1;height:100%;overflow:hidden;position:relative;-webkit-transition:all .5s;transition:all .5s;width:100%}\n.",[1],"u-swiper-title.",[1],"data-v-235751ea{background-color:rgba(0,0,0,.3);bottom:0;color:hsla(0,0%,100%,.9);font-size:",[0,28],";left:0;padding:",[0,12]," ",[0,24],";position:absolute;width:100%}\n.",[1],"u-swiper-item.",[1],"data-v-235751ea{-webkit-box-orient:horizontal;-webkit-box-direction:normal;-webkit-box-align:center;-webkit-align-items:center;align-items:center;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;overflow:hidden}\n",],undefined,{path:"./pMain/components/lc-swiper/lc-swiper.wxss"});
}$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-result data-v-ef212b74'])
Z([3,'pay-state data-v-ef212b74'])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[[6],[[7],[3,'tradeStatus']],[3,'statusImg']]])
Z([3,'pay-img _img data-v-ef212b74'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'config']],[3,'imgBaseUrl']]],[[6],[[7],[3,'tradeStatus']],[3,'statusImg']]],[1,'.png?v\x3d123']])
Z([3,'pay-text data-v-ef212b74'])
Z([a,[[2,'?:'],[[6],[[7],[3,'tradeStatus']],[3,'status']],[1,'支付成功'],[[2,'||'],[[6],[[7],[3,'tradeStateText']],[[6],[[7],[3,'orderDeatil']],[3,'trade_state']]],[1,'支付结果获取失败']]]])
Z([[2,'!'],[[6],[[7],[3,'tradeStatus']],[3,'status']]])
Z([3,'pay-error data-v-ef212b74'])
Z([a,[[2,'||'],[[6],[[7],[3,'tradeStateText']],[[6],[[7],[3,'orderDeatil']],[3,'trade_state']]],[1,'支付结果获取失败，请点击刷新重新同步']]])
Z([[6],[[7],[3,'orderDeatil']],[3,'out_trade_no']])
Z([3,'pay-info data-v-ef212b74'])
Z([3,'pay-info--item data-v-ef212b74'])
Z([3,'label data-v-ef212b74'])
Z([3,'订单号'])
Z([3,'value data-v-ef212b74'])
Z([a,[[6],[[7],[3,'orderDeatil']],[3,'out_trade_no']]])
Z([[2,'&&'],[[6],[[7],[3,'tradeStatus']],[3,'status']],[[6],[[7],[3,'orderDeatil']],[3,'terminal_time']]])
Z(z[12])
Z(z[13])
Z([3,'支付时间'])
Z(z[15])
Z([a,[[6],[[7],[3,'orderDeatil']],[3,'terminal_time']]])
Z([[6],[[7],[3,'orderDeatil']],[3,'total_fee']])
Z(z[12])
Z(z[13])
Z([3,'订单金额'])
Z(z[15])
Z([a,[[2,'+'],[1,'¥'],[[6],[[7],[3,'orderDeatil']],[3,'total_fee']]]])
Z([[6],[[7],[3,'queryParams']],[3,'remark']])
Z(z[12])
Z(z[13])
Z([3,'备注'])
Z([3,'value value--remark data-v-ef212b74'])
Z([a,[[6],[[7],[3,'queryParams']],[3,'remark']]])
Z([3,'__e'])
Z([3,'btn-sure data-v-ef212b74'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'btnClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'?:'],[[6],[[7],[3,'tradeStatus']],[3,'status']],[1,'完成'],[1,'刷新']]])
Z([[7],[3,'isShowHalfScreenAd']])
Z([3,'__l'])
Z([3,'data-v-ef212b74'])
Z([3,'4e565ffb-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./pMain/result/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
var c6C=_n('view')
_rz(z,c6C,'class',0,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,2,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lAD,aBD)
}
var tCD=_n('text')
_rz(z,tCD,'class',5,e,s,gg)
var eDD=_oz(z,6,e,s,gg)
_(tCD,eDD)
_(o0C,tCD)
lAD.wxXCkey=1
_(c6C,o0C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,7,e,s,gg)){h7C.wxVkey=1
var bED=_n('text')
_rz(z,bED,'class',8,e,s,gg)
var oFD=_oz(z,9,e,s,gg)
_(bED,oFD)
_(h7C,bED)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,10,e,s,gg)){o8C.wxVkey=1
var xGD=_n('view')
_rz(z,xGD,'class',11,e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',12,e,s,gg)
var oLD=_n('text')
_rz(z,oLD,'class',13,e,s,gg)
var cMD=_oz(z,14,e,s,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('text')
_rz(z,oND,'class',15,e,s,gg)
var lOD=_oz(z,16,e,s,gg)
_(oND,lOD)
_(hKD,oND)
_(xGD,hKD)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,17,e,s,gg)){oHD.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',18,e,s,gg)
var tQD=_n('text')
_rz(z,tQD,'class',19,e,s,gg)
var eRD=_oz(z,20,e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
var bSD=_n('text')
_rz(z,bSD,'class',21,e,s,gg)
var oTD=_oz(z,22,e,s,gg)
_(bSD,oTD)
_(aPD,bSD)
_(oHD,aPD)
}
var fID=_v()
_(xGD,fID)
if(_oz(z,23,e,s,gg)){fID.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',24,e,s,gg)
var oVD=_n('text')
_rz(z,oVD,'class',25,e,s,gg)
var fWD=_oz(z,26,e,s,gg)
_(oVD,fWD)
_(xUD,oVD)
var cXD=_n('text')
_rz(z,cXD,'class',27,e,s,gg)
var hYD=_oz(z,28,e,s,gg)
_(cXD,hYD)
_(xUD,cXD)
_(fID,xUD)
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,29,e,s,gg)){cJD.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',30,e,s,gg)
var c1D=_n('text')
_rz(z,c1D,'class',31,e,s,gg)
var o2D=_oz(z,32,e,s,gg)
_(c1D,o2D)
_(oZD,c1D)
var l3D=_n('text')
_rz(z,l3D,'class',33,e,s,gg)
var a4D=_oz(z,34,e,s,gg)
_(l3D,a4D)
_(oZD,l3D)
_(cJD,oZD)
}
oHD.wxXCkey=1
fID.wxXCkey=1
cJD.wxXCkey=1
_(o8C,xGD)
}
var t5D=_mz(z,'view',['bindtap',35,'class',1,'data-event-opts',2],[],e,s,gg)
var e6D=_oz(z,38,e,s,gg)
_(t5D,e6D)
_(c6C,t5D)
var c9C=_v()
_(c6C,c9C)
if(_oz(z,39,e,s,gg)){c9C.wxVkey=1
var b7D=_mz(z,'lc-half-screen-ad',['bind:__l',40,'class',1,'vueId',2],[],e,s,gg)
_(c9C,b7D)
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
c9C.wxXCkey=3
_(r,c6C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/result/result.wxml'] = [$gwx1_XC_7, './pMain/result/result.wxml'];else __wxAppCode__['pMain/result/result.wxml'] = $gwx1_XC_7( './pMain/result/result.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/result/result.wxss'] = setCssToHead([".",[1],"pay-result.",[1],"data-v-ef212b74{-webkit-box-orient:vertical;-webkit-box-direction:normal;background:#f7f7f7;-webkit-flex-direction:column;flex-direction:column;height:100vh;overflow-y:scroll}\n.",[1],"pay-result .",[1],"pay-state.",[1],"data-v-ef212b74,.",[1],"pay-result.",[1],"data-v-ef212b74{-webkit-box-align:center;-webkit-align-items:center;align-items:center;display:-webkit-box;display:-webkit-flex;display:flex}\n.",[1],"pay-result .",[1],"pay-state.",[1],"data-v-ef212b74{margin:",[0,24]," 0 ",[0,20],"}\n.",[1],"pay-result .",[1],"pay-img.",[1],"data-v-ef212b74{height:",[0,56],";margin-right:",[0,20],";width:",[0,56],"}\n.",[1],"pay-result .",[1],"pay-text.",[1],"data-v-ef212b74{color:#333;font-size:",[0,32],";font-weight:600;line-height:1}\n.",[1],"pay-result .",[1],"pay-error.",[1],"data-v-ef212b74{color:#999;font-size:",[0,28],";font-weight:500;line-height:",[0,40],";margin-bottom:",[0,64],"}\n.",[1],"pay-result .",[1],"pay-amt.",[1],"data-v-ef212b74{color:#333;display:-webkit-box;display:-webkit-flex;display:flex;font-weight:600;line-height:1;margin:0 0 ",[0,64],"}\n.",[1],"pay-result .",[1],"pay-amt .",[1],"yuan.",[1],"data-v-ef212b74{font-size:",[0,40],";padding-right:",[0,8],";position:relative;top:",[0,8],"}\n.",[1],"pay-result .",[1],"pay-amt .",[1],"price.",[1],"data-v-ef212b74{font-size:",[0,64],"}\n.",[1],"pay-result .",[1],"pay-info.",[1],"data-v-ef212b74{background:#fff;border-radius:12px;margin:0 auto;padding:",[0,32],";width:",[0,638],"}\n.",[1],"pay-result .",[1],"pay-info--item.",[1],"data-v-ef212b74{-webkit-box-pack:justify;-webkit-box-align:baseline;-webkit-align-items:baseline;align-items:baseline;display:-webkit-box;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:400;-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,72],"}\n.",[1],"pay-result .",[1],"pay-info--item .",[1],"label.",[1],"data-v-ef212b74{color:#666;margin-right:",[0,50],";white-space:nowrap}\n.",[1],"pay-result .",[1],"pay-info--item .",[1],"value.",[1],"data-v-ef212b74{color:#333;text-align:right;width:",[0,500],";word-break:break-all}\n.",[1],"pay-result .",[1],"pay-info--item .",[1],"value--remark.",[1],"data-v-ef212b74{line-height:",[0,52],"}\n.",[1],"pay-result .",[1],"pay-info .",[1],"border.",[1],"data-v-ef212b74{border-bottom:",[0,2]," solid #eee}\n.",[1],"pay-result .",[1],"btn-sure.",[1],"data-v-ef212b74{border:",[0,2]," solid #07c160;border-radius:",[0,16],";color:#07c160;font-size:",[0,32],";font-weight:500;height:",[0,92],";line-height:",[0,92],";margin-bottom:",[0,68],";margin-top:",[0,160],";text-align:center;width:",[0,368],"}\n",],undefined,{path:"./pMain/result/result.wxss"});
}$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'welcome data-v-61ef0d02'])
Z([3,'main__header data-v-61ef0d02'])
Z([3,'none'])
Z([3,'__l'])
Z([3,'data-v-61ef0d02'])
Z([3,'扫呗支付'])
Z([3,'6828a555-1'])
Z([3,'__e'])
Z([3,'banner_style data-v-61ef0d02'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toZhaoMu']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'headerStyle']])
Z([3,'banner-box data-v-61ef0d02'])
Z([[2,'&&'],[[6],[[7],[3,'globalParams']],[3,'xcxCode']],[[6],[[7],[3,'merchantInfo']],[3,'mini_openid']]])
Z(z[3])
Z(z[7])
Z(z[7])
Z(z[4])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^bannersLen']],[[4],[[5],[[4],[[5],[1,'getBannersLen']]]]]]]],[[4],[[5],[[5],[1,'^getCurrentImg']],[[4],[[5],[[4],[[5],[1,'getCurrentImg']]]]]]]]])
Z([3,'6828a555-2'])
Z(z[3])
Z(z[4])
Z([3,'6828a555-3'])
Z(z[3])
Z(z[4])
Z([3,'6828a555-4'])
Z(z[3])
Z(z[4])
Z([3,'6828a555-5'])
Z(z[3])
Z(z[4])
Z([3,'6828a555-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./pMain/welcome/welcome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
var x9D=_n('view')
_rz(z,x9D,'class',0,e,s,gg)
var o0D=_n('view')
_rz(z,o0D,'class',1,e,s,gg)
var fAE=_mz(z,'welcome-lc-header',['backType',2,'bind:__l',1,'class',2,'title',3,'vueId',4],[],e,s,gg)
_(o0D,fAE)
_(x9D,o0D)
var cBE=_mz(z,'view',['bindtap',7,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var hCE=_n('view')
_rz(z,hCE,'class',11,e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,12,e,s,gg)){oDE.wxVkey=1
var cEE=_mz(z,'welcome-lc-banner',['bind:__l',13,'bind:bannersLen',1,'bind:getCurrentImg',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
_(cBE,hCE)
_(x9D,cBE)
var oFE=_mz(z,'welcome-lc-member-entrance',['bind:__l',19,'class',1,'vueId',2],[],e,s,gg)
_(x9D,oFE)
var lGE=_mz(z,'welcome-lc-scan',['bind:__l',22,'class',1,'vueId',2],[],e,s,gg)
_(x9D,lGE)
var aHE=_mz(z,'welcome-lc-recruit-link',['bind:__l',25,'class',1,'vueId',2],[],e,s,gg)
_(x9D,aHE)
var tIE=_mz(z,'welcome-lc-slogan',['bind:__l',28,'class',1,'vueId',2],[],e,s,gg)
_(x9D,tIE)
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/welcome/welcome.wxml'] = [$gwx1_XC_8, './pMain/welcome/welcome.wxml'];else __wxAppCode__['pMain/welcome/welcome.wxml'] = $gwx1_XC_8( './pMain/welcome/welcome.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pMain/welcome/welcome.wxss'] = setCssToHead([".",[1],"welcome.",[1],"data-v-61ef0d02{height:100vh}\n.",[1],"welcome .",[1],"main__header.",[1],"data-v-61ef0d02 .",[1],"lc-header{position:absolute!important}\n.",[1],"welcome .",[1],"banner_style.",[1],"data-v-61ef0d02{position:relative;-webkit-transition:background-image .5s ease-in-out;transition:background-image .5s ease-in-out}\n.",[1],"welcome .",[1],"banner_style .",[1],"banner-box.",[1],"data-v-61ef0d02{bottom:0;position:absolute;width:",[0,750],"}\nbody{height:100%;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pMain/welcome/welcome.wxss:1:361)",{path:"./pMain/welcome/welcome.wxss"});
}