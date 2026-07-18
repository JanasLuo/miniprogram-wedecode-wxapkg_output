var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/marketing/copy-tms-ui/choose-address/index.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecarfeedback/pages/index/index.json'] = {"navigationBarTitleText":"意见反馈","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/address/address.json'] = {"navigationBarBackgroundColor":"#4084ff","navigationBarTextStyle":"white","navigationBarTitleText":"填写地址","backgroundColor":"#f9f9f9","backgroundColorTop":"#4084ff","backgroundColorBottom":"#fff","usingComponents":{"tms-choose-address":"../../../copy-tms-ui/choose-address/index","tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/goldrecord/goldrecord.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/index/index.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/kaishu/kaishu.json'] = {"navigationBarTitleText":"凯叔讲故事","backgroundColor":"#F7F7F7","backgroundColorTop":"#F7F7F7","backgroundColorBottom":"#F7F7F7","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/myprize/myprize.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/mytask/mytask.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/ranking/ranking.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/shop/shop.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/marketing/wecartask/pages/taskrule/taskrule.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={"m_./modules/marketing/copy-tms-ui/choose-address/index.wxml:constant":np_0,"m_./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml:tools":np_5,"m_./modules/marketing/wecartask/pages/index/index.wxml:tools":np_6,"m_./modules/marketing/wecartask/pages/myprize/myprize.wxml:tools":np_7,"m_./modules/marketing/wecartask/pages/mytask/mytask.wxml:tools":np_8,"m_./modules/marketing/wecartask/pages/ranking/ranking.wxml:tools":np_9,"m_./modules/marketing/wecartask/pages/shop/shop.wxml:tools":np_10,"m_./modules/marketing/wecartask/pages/taskrule/taskrule.wxml:tools":np_11,"p_./modules/marketing/copy-tms-ui/wxs/classnames.wxs":np_1,"p_./modules/marketing/copy-tms-ui/wxs/event.wxs":np_2,"p_./modules/marketing/copy-tms-ui/wxs/object.wxs":np_3,"p_./modules/marketing/copy-tms-ui/wxs/style.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/marketing/copy-tms-ui/choose-address/index.wxml']={};
f_['./modules/marketing/copy-tms-ui/choose-address/index.wxml']['constant'] =nv_require("m_./modules/marketing/copy-tms-ui/choose-address/index.wxml:constant");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_cdnBase:"https://static.img.tai.qq.com/mp/components/address/",});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/classnames.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/classnames.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_Object = nv_require("p_./modules/marketing/copy-tms-ui/wxs/object.wxs")();function nv_getClassNames(nv_extraMap,nv_rootClass){var nv_arr = [];if (nv_rootClass){nv_arr.nv_push(nv_rootClass)};nv_Object.nv_keys(nv_extraMap).nv_forEach((function (nv_name){if (nv_extraMap[((nt_0=(nv_name),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]){var nv_className = nv_getKebabCase(nv_name);nv_arr.nv_push(nv_className)}}));return(nv_arr.nv_join(" "))};function nv_getKebabCase(nv_str){var nv_arr = nv_str.nv_split("");nv_str = nv_arr.nv_map((function (nv_item,nv_index){if (nv_item.nv_toUpperCase() === nv_item){if (nv_index === 0){return(nv_item)};return("-" + nv_item.nv_toLowerCase())} else {return(nv_item)}}));return(nv_str.nv_join(""))};nv_module.nv_exports = nv_getClassNames;return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/event.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/event.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_onTouchMove(nv_event,nv_ownerInstance){var nv_state = nv_event.nv_instance.nv_getState();if (nv_state.nv_lockScroll){return(false)}};function nv_onLockScrollChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){var nv_state = nv_instance.nv_getState();nv_state.nv_lockScroll = nv_newValue};nv_module.nv_exports = ({nv_onTouchMove:nv_onTouchMove,nv_onLockScrollChange:nv_onLockScrollChange,});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/object.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/object.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_regExp = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){if (!nv_obj){return([])};var nv_str = nv_JSON.nv_stringify(nv_obj).nv_replace(nv_regExp,'');var nv_items = nv_str.nv_split(',');return(nv_items.nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports = ({nv_keys:nv_keys,nv_isArray:nv_isArray,});return nv_module.nv_exports;}

f_['./modules/marketing/copy-tms-ui/wxs/style.wxs'] = nv_require("p_./modules/marketing/copy-tms-ui/wxs/style.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp("^[0-9]+$");function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test("" + nv_value) ? nv_value + "px":nv_value)};function nv_setSingleStyle(nv_stylekey,nv_styleVal){if (!nv_styleVal){return("")};return(nv_stylekey + ":" + nv_styleVal + ";")};function nv_setSingleUnit(nv_stylekey,nv_styleVal){if (nv_styleVal === undefined || nv_styleVal === null || nv_styleVal === ""){return("")};return(nv_stylekey + ":" + nv_addUnit(nv_styleVal) + ";")};function nv_setMultiUnit(){arguments.nv_length=arguments.length;var nv_style = "";for(var nv_i = 0;nv_i < arguments.nv_length;nv_i++){var nv_styleItem = arguments[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];nv_style += nv_setSingleUnit(nv_styleItem[(0)],nv_styleItem[(1)])};return(nv_style)};nv_module.nv_exports = ({nv_addUnit:nv_addUnit,nv_setSingleStyle:nv_setSingleStyle,nv_setMultiUnit:nv_setMultiUnit,nv_setSingleUnit:nv_setSingleUnit,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml']={};
f_['./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml:tools");
function np_5(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/index/index.wxml']={};
f_['./modules/marketing/wecartask/pages/index/index.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/index/index.wxml:tools");
function np_6(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_initTimer(nv_time){if (nv_time < 10){return('0' + nv_time)};return(nv_time)};function nv_getShareClass(nv_data){if (nv_data.nv_status !== 'TASK_TODO'){if (nv_data.nv_type){if (nv_data.nv_status === 'TASK_DONE'){return('get-task')};return('')};return('get-task')};return('')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_initTimer:nv_initTimer,nv_getShareClass:nv_getShareClass,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/myprize/myprize.wxml']={};
f_['./modules/marketing/wecartask/pages/myprize/myprize.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/myprize/myprize.wxml:tools");
function np_7(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_getPrizeIcon(nv_category){if (nv_category === 1){return('redenv')};if (nv_category === 3 || nv_category === 4){return('card')};return('other-prize')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_getPrizeIcon:nv_getPrizeIcon,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/mytask/mytask.wxml']={};
f_['./modules/marketing/wecartask/pages/mytask/mytask.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/mytask/mytask.wxml:tools");
function np_8(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/ranking/ranking.wxml']={};
f_['./modules/marketing/wecartask/pages/ranking/ranking.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/ranking/ranking.wxml:tools");
function np_9(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};function nv_initRank(nv_rank){if (nv_rank > 9999){var nv_rankNum = nv_rank / 1000;return(nv_rankNum.nv_toFixed(1) + 'k')};return(nv_rank)};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,nv_initRank:nv_initRank,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/shop/shop.wxml']={};
f_['./modules/marketing/wecartask/pages/shop/shop.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/shop/shop.wxml:tools");
function np_10(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

f_['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml']={};
f_['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml']['tools'] =nv_require("m_./modules/marketing/wecartask/pages/taskrule/taskrule.wxml:tools");
function np_11(){var nv_module={nv_exports:{}};function nv_bgColor(nv_scroll){if (nv_scroll < 0.5){return('rgba(0,0,0,0)')};var nv_num = nv_scroll / 32 > 1 ? 1:nv_scroll / 32;return('rgba(53,13,118, ' + nv_num + ')')};nv_module.nv_exports = ({nv_bgColor:nv_bgColor,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx7();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/copy-tms-ui/utils/classnames.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,u){var e=[];return u&&e.push(u),t&&Object.keys(t).forEach((function(u){t[u]&&e.push(u)})),e.join(" ")};
},{isPage:false,isComponent:false,currentFile:'modules/marketing/copy-tms-ui/utils/classnames.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/copy-tms-ui/utils/inputBehavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={properties:{customStyle:String,confirmType:String,confirmHold:Boolean,placeholder:String,placeholderStyle:String,disabled:Boolean,readonly:Boolean,autoFocus:Boolean,focus:Boolean,maxlength:{type:Number,value:-1},customValue:{type:String,value:""},cursorSpacing:{type:Number,value:50},textAlign:{type:String,value:"left"},type:{type:String,value:"text"},clearable:{type:Boolean,value:!0},invalid:{type:Boolean,value:!1},cursor:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean,selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1}},data:{content:"",placeholderClass:"placeholder-class",focused:!1},attached:function(){this.updateValue()},methods:{updateValue:function(){this.setData({content:this.data.customValue||""})},clearInput:function(){var e=this.data,t=e.disabled,a=e.readonly;t||a||(this.setData({content:""}),this.triggerEvent("clear-input"))},onInputChange:function(e){var t=this.data,a=t.type,n=t.content,o=e.detail.value;return/number|idcard/.test(a)&&!/^\d*$/.test(o)?n:"digit"!==a||/^[0-9]*(\.?[0-9]*)?$/.test(o)?(this.setData({content:o}),void this.triggerEvent("content-change",e.detail)):n},onClick:function(e){this.triggerEvent("click",e.detail)},onBlur:function(e){this.setData({focused:!1}),this.triggerEvent("blur",e.detail)},onFocus:function(e){this.setData({focused:!0}),this.triggerEvent("focus",e.detail)},onConfirm:function(e){this.triggerEvent("confirm",e.detail)},onKeyboardHeightChange:function(e){this.triggerEvent("keyboardheightchange",e.detail)}},observers:{customValue:function(){this.updateValue()}}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'modules/marketing/copy-tms-ui/utils/inputBehavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/copy-tms-ui/utils/rect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRect=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).select(t).boundingClientRect(n).exec()}))},exports.getRectAll=function(e,t){return new Promise((function(n){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect(n).exec()}))},exports.getSystemInfoSync=function(){e||(e=wx.getSystemInfoSync());return e};var e=null;
},{isPage:false,isComponent:false,currentFile:'modules/marketing/copy-tms-ui/utils/rect.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/copy-tms-ui/utils/style.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNumberUnit=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"px",i=Number(e.replace(/[^0-9]/gi,"")||t),n=e.replace(/[0-9]/gi,"")||r;return[i,n]};
},{isPage:false,isComponent:false,currentFile:'modules/marketing/copy-tms-ui/utils/style.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecarfeedback/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=l(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),u=require("../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../@babel/runtime/helpers/createClass"),n=l(require("./Model"));function l(e){return e&&e.__esModule?e:{default:e}}exports.default=function(){return a((function e(){u(this,e)}),null,[{key:"createFeedBack",value:(s=t(r.default.mark((function e(t){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",n.default.createFeedBack(t));case 1:case"end":return e.stop()}}),e)}))),function(e){return s.apply(this,arguments)})},{key:"getIPXStatus",value:(l=t(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",-1!==wx.getSystemInfoSync().model.search("iPhone X"));case 1:case"end":return e.stop()}}),e)}))),function(){return l.apply(this,arguments)})},{key:"uploadImage",value:function(r,t){return n.default.uploadImage(r,e({},t))}}]);var l,s}();
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecarfeedback/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecarfeedback/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0});exports.default=function(){function a(){r(this,a)}return t(a,null,[{key:"doUpload",value:function(r,t,a){return u.tms.createRequest().upload(r,t,e({},a)).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"doRequest",value:function(e,r,t){return u.tms.createRequest()[t](e,r).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"createFeedBack",value:function(r){return a.doRequest("wecar/feedback/create",e({},r),"post")}},{key:"uploadImage",value:function(r,t){return a.doUpload("wecar/feedback/uploadImage",r,e({},t))}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecarfeedback/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecartask/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../@babel/runtime/helpers/createClass"),c=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var l=["40006710901","106747","12858200","128510601","1008510603","10085106127"],i={bmwChannel:"40006710901",ccChannel:"12858200"},o=exports.default=function(){function s(){n(this,s)}return u(s,null,[{key:"report",value:(C=t(a.default.mark((function e(t){var n,u,s,l,i,o,f,d,p;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=c.default.currentCarService.getCarInfo()||{},u=n.wecarId,s=void 0===u?"":u,l=n.channel,i=void 0===l?"":l,e.next=3,getApp({allowDefault:!0}).tms.getLoginInfo();case 3:return o=e.sent,f=o.userId,d=void 0===f?"":f,p=(new Date).getTime(),e.abrupt("return",c.default.report(r(r({4:s,11:i,26:"K"},t),{},{38:d,39:p})));case 8:case"end":return e.stop()}}),e)}))),function(e){return C.apply(this,arguments)})},{key:"setChannel",value:function(e){s.mockChannel=e}},{key:"getCarParam",value:function(e){var a=c.default.currentCarService.getCarInfo()||{},r=a.wecarId,t=void 0===r?"":r,n=a.channel,u=void 0===n?"":n,o=u;return!l.includes(u)&&e&&(o=i.ccChannel,s.mockChannel&&(o=i["".concat(s.mockChannel,"Channel")])),{wecarId:t,channel:o}}},{key:"getTaskV2List",value:(y=t(a.default.mark((function e(){var t,n;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={},n=s.getCarParam(!0),e.prev=2,e.next=5,c.default.getTaskV2List(r({},n));case 5:t=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.abrupt("return",t);case 12:case"end":return e.stop()}}),e,null,[[2,8]])}))),function(){return y.apply(this,arguments)})},{key:"setTaskV2Status",value:function(e){var a=s.getCarParam();return c.default.setTaskV2Status(r(r({},e),a))}},{key:"taskV2Open",value:function(e){var a=s.getCarParam();return c.default.taskV2Open(r(r({},e),a))}},{key:"getTaskV2RankList",value:(m=t(a.default.mark((function e(t){var n,u,l,i,o;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.categoryKey,l={categoryKey:u=void 0===n?"":n},i=s.getCarParam(),e.prev=3,e.next=6,c.default.getTaskV2RankList(r(r(r({},t),i),{},{topNum:50}));case 6:o=e.sent,l=r(r({},o),{},{categoryKey:u}),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(3);case 12:return e.abrupt("return",l);case 14:case"end":return e.stop()}}),e,null,[[3,10]])}))),function(e){return m.apply(this,arguments)})},{key:"getTaskV2GoldBalance",value:(h=t(a.default.mark((function e(t){var n,u;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},u=s.getCarParam(!0),e.prev=2,e.next=5,c.default.getTaskV2GoldBalance(r(r({},t),u));case 5:n=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.abrupt("return",n);case 12:case"end":return e.stop()}}),e,null,[[2,8]])}))),function(e){return h.apply(this,arguments)})},{key:"getTaskV2YdayGold",value:(g=t(a.default.mark((function e(t){var n,u;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},u=s.getCarParam(),e.prev=2,e.next=5,c.default.getTaskV2YdayGold(r(r({},t),u));case 5:n=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.abrupt("return",n);case 12:case"end":return e.stop()}}),e,null,[[2,8]])}))),function(e){return g.apply(this,arguments)})},{key:"getTaskV2GoldRecord",value:(k=t(a.default.mark((function t(n){var u,l,i,o;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return u=[],l=s.getCarParam(!0),a.prev=2,a.next=5,c.default.getTaskV2GoldRecord(r(r({},n),l));case 5:i=a.sent,o=i.records,u=e(void 0===o?[]:o),a.next=13;break;case 11:a.prev=11,a.t0=a.catch(2);case 13:return a.abrupt("return",u);case 15:case"end":return a.stop()}}),t,null,[[2,11]])}))),function(e){return k.apply(this,arguments)})},{key:"getTaskV2Goods",value:(v=t(a.default.mark((function r(){var t,n,u,l;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return t=[],n=s.getCarParam(!0),a.prev=2,a.next=5,c.default.getTaskV2Goods(n);case 5:u=a.sent,l=u.commodities,t=e(void 0===l?[]:l),a.next=13;break;case 11:a.prev=11,a.t0=a.catch(2);case 13:return a.abrupt("return",t);case 15:case"end":return a.stop()}}),r,null,[[2,11]])}))),function(){return v.apply(this,arguments)})},{key:"exchangeCash",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeCash(r(r({},e),a))}},{key:"exchangeSp",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeSp(r(r({},e),a))}},{key:"exchangeCard",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeCard(r(r({},e),a))}},{key:"exchangeCardList",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeCardList(r(r({},e),a))}},{key:"exchangeHima",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeHima(r(r({},e),a))}},{key:"exchangeReal",value:function(e){var a=s.getCarParam(!0);return c.default.exchangeReal(r(r({},e),a))}},{key:"getUserOfficialFollowStatus",value:function(e){return c.default.getUserOfficialFollowStatus(r({},e))}},{key:"syncOfficialTaskStatus",value:function(e){var a=s.getCarParam();return c.default.setTaskV2Status(r(r({},e),a))}},{key:"fetchAddress",value:(p=t(a.default.mark((function e(){var r;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.prev=1,e.next=4,c.default.fetchAddress();case 4:r=e.sent,e.next=9;break;case 7:e.prev=7,e.t0=e.catch(1);case 9:return e.abrupt("return",r);case 11:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(){return p.apply(this,arguments)})},{key:"getWecarTaskConfig",value:function(){var e=s.getCarParam(!0);return c.default.getWecarTaskConfig(r({},e))}},{key:"getMyPrizeList",value:(d=t(a.default.mark((function r(){var t,n,u,l;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return t=[],n=s.getCarParam(),a.prev=2,a.next=5,c.default.getMyPrizeList(n);case 5:u=a.sent,l=u.exchangedCommodities,t=e(void 0===l?[]:l),a.next=13;break;case 11:a.prev=11,a.t0=a.catch(2);case 13:return a.abrupt("return",t);case 15:case"end":return a.stop()}}),r,null,[[2,11]])}))),function(){return d.apply(this,arguments)})},{key:"uploadTaskImage",value:function(e,a){var t=s.getCarParam();return c.default.uploadTaskImage(e,r(r({},t),a))}},{key:"getTaskV2Sum",value:(f=t(a.default.mark((function e(t){var n,u,l,i,o,f;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=s.getCarParam(!0),u={},e.prev=2,e.next=5,c.default.getTaskV2Sum(r(r({},n),{},{time:t}));case 5:l=e.sent,i=l.cardList,o=void 0===i?[]:i,u=r({},l),t||(f=(o||[]).filter((function(e){return"TASK_DOING"!==e.status})),u=r(r({},u),{},{cardList:f})),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(2);case 13:return e.abrupt("return",u);case 15:case"end":return e.stop()}}),e,null,[[2,11]])}))),function(e){return f.apply(this,arguments)})},{key:"getMyTaskList",value:(o=t(a.default.mark((function e(){var t,n,u;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.getTaskV2Sum("now");case 2:return t=e.sent,n=t.cardList,u={all:[],doing:[],done:[],fail:[]},((void 0===n?[]:n)||[]).forEach((function(e){var a=e.status,t=void 0===a?"":a,n=e.drawTime,c="doing";"TASK_DONE"===t&&(c="done"),"TASK_TRY_FAILED"!==t&&"TASK_FAILED"!==t||(c="fail");var s=new Date((void 0===n?0:n)+288e5).toJSON();s=s.substr(0,19).replace("T"," ");var l=r(r({},e),{},{drawTime:s});u[c].push(l),u.all.push(l)})),e.abrupt("return",u);case 8:case"end":return e.stop()}}),e)}))),function(){return o.apply(this,arguments)})}]);var o,f,d,p,v,k,g,h,m,y,C}();o.mockChannel="",o.currentCarService=c.default.currentCarService;
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecartask/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecartask/logic/Controller.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("./Controller"));function s(e){return e&&e.__esModule?e:{default:e}}describe("Controller",(function(){test("getTaskV2List success",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{getTaskV2List:function(){return Promise.resolve(n)}})),e.next=5,r.default.getTaskV2List();case 5:u=e.sent,expect(u).toEqual(n);case 7:case"end":return e.stop()}}),a)})))),test("setTaskV2Status",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{setTaskV2Status:function(){return Promise.resolve(n)}})),e.next=5,r.default.setTaskV2Status();case 5:u=e.sent,expect(u).toEqual({});case 7:case"end":return e.stop()}}),a)})))),test("taskV2Open",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{taskV2Open:function(){return Promise.resolve(n)}})),e.next=5,r.default.taskV2Open();case 5:u=e.sent,expect(u).toEqual({});case 7:case"end":return e.stop()}}),a)})))),it("getTaskV2GoldBalance success",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{getTaskV2GoldBalance:function(){return Promise.resolve(n)}})),e.next=5,r.default.getTaskV2GoldBalance();case 5:u=e.sent,expect(u).toEqual(n);case 7:case"end":return e.stop()}}),a)})))),test("getTaskV2YdayGold success",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{getTaskV2YdayGold:function(){return Promise.resolve(n)}})),e.next=5,r.default.getTaskV2YdayGold();case 5:u=e.sent,expect(u).toEqual(n);case 7:case"end":return e.stop()}}),a)})))),test("getTaskV2GoldRecord success",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n=[],r.default.__set__("m",t(t({},s),{},{getTaskV2GoldRecord:function(){return Promise.resolve(n)}})),e.next=5,r.default.getTaskV2GoldRecord();case 5:u=e.sent,expect(u).toEqual(n);case 7:case"end":return e.stop()}}),a)})))),test("getTaskV2Goods success",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n=[],r.default.__set__("m",t(t({},s),{},{getTaskV2Goods:function(){return Promise.resolve(n)}})),e.next=5,r.default.getTaskV2Goods();case 5:u=e.sent,expect(u).toEqual(n);case 7:case"end":return e.stop()}}),a)})))),test("exchangeCash",a(e.default.mark((function a(){var s,n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.default.__get__("m"),n={},r.default.__set__("m",t(t({},s),{},{exchangeCash:function(){return Promise.resolve(n)}})),e.next=5,r.default.exchangeCash();case 5:u=e.sent,expect(u).toEqual({});case 7:case"end":return e.stop()}}),a)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecartask/logic/Controller.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecartask/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),a=getApp({allowDefault:!0}),s=exports.default=function(){function s(){t(this,s)}return r(s,null,[{key:"doUpload",value:function(t,r,s){return a.tms.createRequest().upload(t,r,e({},s)).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"doRequest",value:function(e,t,r){return a.tms.createRequest()[r](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"getTaskV2List",value:function(t){return s.doRequest("wecar/taskv2/list",e({},t),"post")}},{key:"setTaskV2Status",value:function(t){return s.doRequest("wecar/taskv2/setstatus",e({},t),"post")}},{key:"taskV2Open",value:function(t){return s.doRequest("wecar/taskv2/open",e({},t),"post")}},{key:"getTaskV2RankList",value:function(t){return s.doRequest("wecar/taskv2/ranklist",e({},t),"post")}},{key:"getTaskV2GoldBalance",value:function(t){return s.doRequest("wecar/taskv2/goldbalance",e({},t),"post")}},{key:"getTaskV2YdayGold",value:function(t){return s.doRequest("wecar/taskv2/ydaygold",e({},t),"post")}},{key:"getTaskV2GoldRecord",value:function(t){return s.doRequest("wecar/taskv2/goldrecord",e({},t),"post")}},{key:"getTaskV2Goods",value:function(t){return s.doRequest("wecar/taskv2/goods",e({},t),"post")}},{key:"exchangeCash",value:function(t){return s.doRequest("wecar/taskv2/exchangecash",e({},t),"post")}},{key:"exchangeSp",value:function(t){return s.doRequest("wecar/taskv2/exchangesp",e({},t),"post")}},{key:"exchangeCard",value:function(t){return s.doRequest("wecar/taskv2/exchangecard",e({},t),"post")}},{key:"exchangeCardList",value:function(t){return s.doRequest("wecar/taskv2/exchangecardlist",e({},t),"post")}},{key:"exchangeHima",value:function(t){return s.doRequest("wecar/taskv2/exchangehima",e({},t),"post")}},{key:"exchangeReal",value:function(t){return s.doRequest("wecar/taskv2/exchangereal",e({},t),"post")}},{key:"getUserOfficialFollowStatus",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return s.doRequest("user/official/followstatus",e({},t),"get")}},{key:"fetchAddress",value:function(){return s.doRequest("user/delivery/get",{},"get")}},{key:"getWecarTaskConfig",value:function(t){return a.tms.getConfig("/mycar/wecartask/config",e({},t))}},{key:"getMyPrizeList",value:function(t){return s.doRequest("wecar/taskv2/myprize",e({},t),"post")}},{key:"uploadTaskImage",value:function(t,r){return s.doUpload("wecar/taskv2/image",t,e({},r))}},{key:"getTaskV2Sum",value:function(t){return s.doRequest("wecar/taskv2/sum",e({},t),"post")}}])}();s.currentCarService=a.tms.getCarManager(),s.report=a.tms.getReporter().report,s.RTLOG=a.tms.getRealtimeLogManager(),s.LOG=a.tms.getLogManager();
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecartask/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecartask/pages/index/index.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},o=require("../../../../../@babel/runtime/helpers/asyncToGenerator");var a=global.wxPageInstance,n=global.wx;describe("我的车小程序",(function(){beforeEach((function(){jest.restoreAllMocks()})),test("onShow",o(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.countDown=jest.fn(),a.getCunrentCar=jest.fn(),a.getTaskList=jest.fn(),a.getYdayResult=jest.fn(),a.getUserOfficialFollowStatus=jest.fn(),a.obCategory=jest.fn(),a.countDown=jest.fn(),e.next=9,a.onShow();case 9:expect(n.showLoading).toBeCalled(),expect(a.countDown).toBeCalled(),expect(a.getCunrentCar).toBeCalled(),expect(a.getTaskList).toBeCalled(),expect(a.getYdayResult).toBeCalled(),expect(a.getUserOfficialFollowStatus).toBeCalled(),expect(a.obCategory).toBeCalled(),expect(a.countDown).toBeCalled(),expect(n.hideLoading).toBeCalled();case 18:case"end":return e.stop()}}),e)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecartask/pages/index/index.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/marketing/wecartask/pages/shop/shop.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=s(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("./shop"));function s(e){return e&&e.__esModule?e:{default:e}}var r=global.wxPageInstance,n=global.wx;describe("我的车小程序",(function(){beforeEach((function(){jest.restoreAllMocks()})),test("onShow",t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return jest.spyOn(r,"getGoods"),r.getGoods=jest.fn(),jest.spyOn(r,"fetchAddress"),r.fetchAddress=jest.fn(),jest.spyOn(r,"getTaskV2GoldBalance"),r.getTaskV2GoldBalance=jest.fn(),e.next=8,r.onShow();case 8:expect(n.showLoading).toBeCalled(),expect(r.getGoods).toBeCalled(),expect(r.fetchAddress).toBeCalled(),expect(r.getTaskV2GoldBalance).toBeCalled(),expect(n.hideLoading).toBeCalled();case 13:case"end":return e.stop()}}),t)})))),test("getTaskV2GoldBalance",t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return jest.clearAllMocks(),a.default.__set__("c",{getTaskV2GoldBalance:jest.fn().mockImplementation((function(){return Promise.resolve(0)}))}),e.next=4,r.getTaskV2GoldBalance();case 4:expect(r.data.goldCoin).toStrictEqual(0);case 5:case"end":return e.stop()}}),t)})))),test("getGoods",t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return jest.clearAllMocks(),e.next=3,r.getGoods();case 3:expect(r.data.goodList).toStrictEqual([]);case 4:case"end":return e.stop()}}),t)})))),test("fetchAddress",t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return jest.clearAllMocks(),a.default.__set__("c",{fetchAddress:jest.fn().mockImplementation((function(){return Promise.resolve({busiErr:0,info:[]})}))}),e.next=4,r.fetchAddress();case 4:expect(r.data.realData).toStrictEqual({phone:"",name:"",province:"",city:"",district:"",address:""});case 5:case"end":return e.stop()}}),t)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/marketing/wecartask/pages/shop/shop.test.js'});$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[6],[[7],[3,'style']],[3,'wrap']])
Z([[7],[3,'tipShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./modules/marketing/copy-tms-ui/choose-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_n('slot')
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/copy-tms-ui/choose-address/index.wxml'] = [$gwx7_XC_0, './modules/marketing/copy-tms-ui/choose-address/index.wxml'];else __wxAppCode__['modules/marketing/copy-tms-ui/choose-address/index.wxml'] = $gwx7_XC_0( './modules/marketing/copy-tms-ui/choose-address/index.wxml' );
	;__wxRoute = "modules/marketing/copy-tms-ui/choose-address/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/copy-tms-ui/choose-address/index.js";define("modules/marketing/copy-tms-ui/choose-address/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator");var o=getApp({allowDefault:!0}).tms,r=o.createRequest,s=o.getLogManager,d=r(),c={getLogManager:s};Component({properties:{spId:{type:String,value:""},businessId:{type:String,value:""},customStyle:{type:Object,observer:function(){this.updateCustomStyle()}},buttonText:{type:String,value:"保存"}},data:{name:"",phone:"",address:"",region:[],adCode:"",nation:"",ifCanSave:!1,tipShow:!1,style:{wrap:"",btnWechat:"",tipWechat:"",infoWrap:"",btnSave:""}},logger:null,attached:function(){var e=this;return i(a.default.mark((function t(){var i,o,r,s,c,u,h,l,p;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.updateCustomStyle(),t.next=3,d.get("user/delivery/get",{});case 3:if(0===(i=t.sent).errCode&&i.resData.info&&0!==i.resData.info.length){t.next=6;break}return t.abrupt("return");case 6:o=n(i.resData.info,1),r=o[0],s=r.name,c=r.deliveryAddress,u=r.mobilePhone,h=[r.province,r.city,r.district],e.data.adCode=r.adcode,e.setData({name:s,phone:u,region:h,address:c}),e.setData({ifCanSave:e.validate()}),l=wx.getSystemInfoSync(),p=-1!==l.model.search("iPhone"),e.setData({iPhoneStyle:p?"iPhoneStyle":""});case 17:case"end":return t.stop()}}),t)})))()},ready:function(){},methods:{updateCustomStyle:function(){var e=this.data.customStyle||{},a=e.wrap,n=void 0===a?"":a,i=e.btnWechat,o=void 0===i?"":i,r=e.tipWechat,s=void 0===r?"":r,d=e.infoWrap,c=void 0===d?"":d,u=e.btnSave,h=void 0===u?"":u;this.setData({style:t(t({},this.data.style),{},{wrap:n,btnWechat:o,tipWechat:s,infoWrap:c,btnSave:h})})},wechatAddressTap:function(){var e=this;this.getUserAuth("scope.address").then((function(){return e.chooseWXAddr()})).catch((function(e){e.isFirstAuth||e.cancel||wx.showToast({title:"未授权获取微信地址薄",icon:"none"})}))},chooseWXAddr:function(){var e=this;wx.chooseAddress({success:function(t){var a=[];a[0]=t.provinceName,a[1]=t.cityName,a[2]=t.countyName,e.setData({name:t.userName,phone:t.telNumber}),e.regionValidate(a)?(e.data.region=a,e.data.address=t.detailInfo,e.setData({ifCanSave:e.validate()}),e.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})}})},locationTap:function(){var e=this;this.getUserAuth("scope.userLocation").then((function(){return e.chooseWXLocation()})).catch((function(e){e.isFirstAuth||e.cancel||wx.showToast({title:"未授权获取地理位置",icon:"none"})}))},chooseWXLocation:function(){var e=this;wx.chooseLocation({success:function(t){var a=t.latitude,n=t.longitude;d.post("basic/lbs/decode",{lat:a,lng:n}).then((function(t){if(0!==t.errCode||"156"!==t.resData.result.ad_info.nation_code)return wx.showToast({title:"地区暂不支持",icon:"none"}),void e.log("逆地址解析失败 ".concat(t.errCode," ").concat(t.errMsg));var a=t.resData.result.ad_info,n=t.resData.result.formatted_addresses.recommend,i=t.resData.result.address;e.data.adCode=a.adcode,e.data.nation=a.nation;var o=[];o[0]=a.province,o[1]=a.city,o[2]=a.district,e.regionValidate(o)?(e.data.region=o,e.data.address="".concat(i).concat(n),e.setData({ifCanSave:e.validate()}),e.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})}))}})},getUserAuth:function(e){var t=this;return this.everDidAuth(e).catch((function(){return t.auth(e).then((function(){return{allow:!0}})).catch((function(e){var t=Object.assign({},e);return t.isFirstAuth=!0,Promise.reject(t)}))})).then((function(a){if(!a.allow)return t.attempToAuthInSetting(e)}))},everDidAuth:function(e){return new Promise((function(t,a){wx.getSetting({success:function(n){void 0===n.authSetting[e]?a(new Error("never call wx.auth({ scope: ".concat(e," })"))):t({allow:n.authSetting[e]})},fail:a})}))},auth:function(e){return new Promise((function(t,a){wx.authorize({scope:e,success:t,fail:a})}))},attempToAuthInSetting:function(e){var t=this;return new Promise((function(a,n){var i="scope.address"===e?"微信地址薄":"地理位置";wx.showModal({title:"",content:"您未授权获取".concat(i,"，请完成授权，谢谢！"),cancelText:"不了",confirmText:"去授权",confirmColor:"#4875fd",success:function(i){var o=new Error;if(!i.confirm)return o.cancel=!0,void n(o);t.goAuthInSetting(e).then(a).catch((function(){return n(o)}))}})}))},goAuthInSetting:function(e){return new Promise((function(t,a){wx.openSetting({success:function(n){var i=n.authSetting;(i?i[e]:null)?t():a(new Error(n))}})}))},bindRegionChange:function(e){var t=e.detail.value;this.regionValidate(t)?(this.data.region=t,this.setData({ifCanSave:this.validate()}),this.getAdCodeByRegion()):wx.showToast({title:"地区暂不支持",icon:"none"})},nameKeyInput:function(e){this.data.name=e.detail.value,this.setData({ifCanSave:this.validate()})},phoneKeyInput:function(e){this.data.phone=e.detail.value,this.setData({ifCanSave:this.validate()})},addressKeyInput:function(e){this.data.address=e.detail.value,this.setData({ifCanSave:this.validate()})},validate:function(){return""!==this.data.name&&""!==this.data.phone&&""!==this.data.address&&""!==this.data.adCode&&!!this.regionValidate(this.data.region)},regionValidate:function(e){if(0===e.length)return!0;var t=n(e,1)[0];return!["台湾省","香港特别行政区","澳门特别行政区"].includes(t)},getAdCodeByRegion:function(){var e=this;this.setData({ifCanSave:!1}),this.setData({tipShow:!1}),d.post("basic/lbs/encode",{address:this.data.region.join("")}).then((function(t){if(0===t.errCode){var a=t.resData.adInfo;e.data.adCode=a.adcode,e.setData({region:e.data.region,address:e.data.address}),e.setData({ifCanSave:e.validate()})}else e.setData({tipShow:!0})})).catch((function(t){e.log("解析AdCode失败 ".concat(t)),e.setData({tipShow:!0}),e.setData({ifCanSave:e.validate()})}))},log:function(){var e;if(!this.logger){var t=null==c?void 0:c.getLogManager;t&&(this.logger=t())}for(var a=arguments.length,n=new Array(a),i=0;i<a;i++)n[i]=arguments[i];null===(e=this.logger)||void 0===e||e.info.apply(e,n)},saveTap:function(){var e=this;return i(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(/^1\d{10}$/.test(e.data.phone)){t.next=3;break}return wx.showToast({title:"请输入正确号码",icon:"none"}),t.abrupt("return");case 3:d.post("user/delivery/set",{businessId:e.data.businessId,spId:e.data.spId,mobilePhone:e.data.phone,name:encodeURIComponent(e.data.name),country:e.data.nation,province:e.data.region[0],city:e.data.region[1],district:e.data.region[2],deliveryAddress:encodeURIComponent(e.data.address),adcode:e.data.adCode}).then((function(){e.triggerEvent("addrchange",{adCode:e.data.adCode,name:e.data.name,phone:e.data.phone,region:e.data.region,address:e.data.address})}));case 4:case"end":return t.stop()}}),t)})))()},tipTap:function(){this.setData({tipShow:!1})}},tmsAutoReport:!0,tmsReportEvents:[{name:"tipTap",type:"bind:tap"},{name:"wechatAddressTap",type:"bind:tap"},{name:"nameKeyInput",type:"bind:input"},{name:"phoneKeyInput",type:"bind:input"},{name:"bindRegionChange",type:"bind:change"},{name:"locationTap",type:"bind:tap"},{name:"addressKeyInput",type:"bind:input"}],tmsComponentName:"choose-address"});
},{isPage:false,isComponent:true,currentFile:'modules/marketing/copy-tms-ui/choose-address/index.js'});require("modules/marketing/copy-tms-ui/choose-address/index.js");$gwx7_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_1 || [];
function gz$gwx7_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([a,[3,'page '],[[7],[3,'deviceType']]])
Z([[2,'&&'],[[7],[3,'topInfo']],[[6],[[7],[3,'topInfo']],[3,'rightIcon']]])
Z([3,'bg-content'])
Z([[6],[[7],[3,'topInfo']],[3,'rightIcon']])
Z([[2,'>'],[[6],[[6],[[7],[3,'topInfo']],[3,'bottomItems']],[3,'length']],[1,0]])
Z([3,'page-feedback form'])
Z([3,'form-item__content'])
Z([[6],[[7],[3,'formVal']],[3,'description']])
Z([[2,'<'],[[6],[[6],[[7],[3,'formVal']],[3,'imageList']],[3,'length']],[1,5]])
Z([[6],[[7],[3,'formVal']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_1=true;
var x=['./modules/marketing/wecarfeedback/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_1_1()
var cF=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var hG=_n('view')
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',3,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
}
var aL=_n('view')
_rz(z,aL,'class',6,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',7,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,8,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,9,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(hG,aL)
oH.wxXCkey=1
_(cF,hG)
_(r,cF)
var xQ=_n('protocol-modal')
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecarfeedback/pages/index/index.wxml'] = [$gwx7_XC_1, './modules/marketing/wecarfeedback/pages/index/index.wxml'];else __wxAppCode__['modules/marketing/wecarfeedback/pages/index/index.wxml'] = $gwx7_XC_1( './modules/marketing/wecarfeedback/pages/index/index.wxml' );
	;__wxRoute = "modules/marketing/wecarfeedback/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecarfeedback/pages/index/index.js";define("modules/marketing/wecarfeedback/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=n(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var i=getApp().tms.getReporter();Page({data:{currModule:{},formVal:{wecarId:"",userId:"",app:"",type:"",content:"",description:"",imageList:[]},isIPX:r.default.getIPXStatus(),moduleList:[{id:0,name:"手车互联",value:"手车互联",moduleType:"send2car"},{id:1,name:"小场景",value:"小场景",moduleType:"moss"},{id:2,name:"地图导航",value:"地图导航",moduleType:"mapNav"},{id:3,name:"停车缴费",value:"停车缴费",moduleType:"parkingFee"},{id:4,name:"其他",value:"其他",moduleType:"other"}],topInfo:{leftTextTop:"",leftTextBottom:"我们珍视每一条反馈并将持续改进",rightIcon:"https://moss.tai.qq.com/src/mycar/parking/feed-back.png",rightIconStyle:"width:220rpx;height:220rpx;",leftTextBottomStyle:"font-size:36rpx;line-height:48rpx;color: rgba(0, 0, 0, 0.92);width:324rpx;"},topTitleStyle:"",deviceType:"wmpf",source:"",pagesLength:1},pageOptions:{},submitLock:!1,onLoad:function(e){console.log("~~~feedback onLoad options",e),this.pageOptions=e;var t=e.wecarId,a=void 0===t?"":t,o=e.userId,r=void 0===o?"":o,n=e.packageName,i=void 0===n?"com.tencent.wecar":n,s=e.moduleType,c=void 0===s?"":s,u={};c&&(u=this.data.moduleList.filter((function(e){return e.moduleType===c}))[0]||{}),this.setData({"formVal.wecarId":a,"formVal.userId":r,"formVal.app":i,currModule:u,"formVal.type":u.value||""}),this.init(e)},init:function(e){console.log(666);var t=e.source,a=void 0===t?"11":t;console.log("init source",a),this.setData({source:a||"homepage"});var o=wx.getSystemInfoSync();console.log("~getSystemInfoSync res",o),this.getScreenStyle(o);var r=getCurrentPages().length;this.setData({pagesLength:r})},getScreenStyle:function(e){var t,a=e.screenWidth/e.screenHeight;console.log("~~~rate",!!a,a),t=a?a<.6?"wmpf":"mpp":"wmpf",this.setData({deviceType:t}),"wmpf"===t&&this.getMenuPosition(),console.log("~~~deviceType",t)},getMenuPosition:function(){if(wx.getMenuButtonBoundingClientRect){var e=wx.getMenuButtonBoundingClientRect();console.log("~~~top rect",e),this.setData({topTitleStyle:"padding-top:"+e.top+"px;"})}},setModule:function(e){var t=e.currentTarget.dataset.item;this.setData({currModule:t,"formVal.type":t.value})},setDetailDesc:function(e){var t=e.detail.value;this.setData({"formVal.description":t})},setContact:function(e){var t=e.detail.value;this.setData({"formVal.content":t})},clearCurrFormItem:function(e){var t=e.currentTarget.dataset.key,a=this.data.formVal;a[t]="",this.setData({formVal:a})},validateForm:function(){var e=!0,t="",a=this.data.formVal,o=a.type,r=a.content,n=a.description;return o?n?r?r&&!/^[1][2,3,4,5,6,7,8,9][0-9]{9}$/.test(r)&&(e=!1,t="联系方式格式\n不正确,请重新输入！"):(e=!1,t="联系方式不能\n为空,请填写！"):(e=!1,t="详细描述不能\n为空,请填写！"):(e=!1,t="问题模块不能\n为空,请选择！"),{isPassed:e,errorToast:t}},submitForm:function(){var e=this;if(!this.submitLock){this.submitLock=!0;var t=this.validateForm(),a=t.isPassed,n=t.errorToast;if(!a)return wx.showToast({title:n,icon:"none",duration:800}),this.submitLock=!1,!1;var s=this.pageOptions,c=s.plateNumber,u=s.additionalInfo,l={};if(u&&"null"!==u)for(var p=u.split(";"),d=0;d<p.length;d++)l[p[d].split("-")[0]]=unescape(p[d].split("-")[1]);console.log("------additionalInfo转换theRequest------",l);var m="".concat(l.cpspName,"-").concat(l.parkingTime,"-").concat(l.parkingFee,"-").concat(l.parkingName,"-").concat(l.enterTime,"-").concat(l.address),f=this.data.formVal,g=o(o({},f),{},{description:c?"".concat(f.description,"-").concat(c,"-").concat(m):f.description});r.default.createFeedBack(g).then((function(){wx.showToast({title:"提交成功!",icon:"success",duration:800}),e.resetForm(),e.submitLock=!1;var t=g.type,a=g.wecarId,r=g.userId,n=g.description,s=g.content,c=JSON.stringify(l);console.log("~~~report2:reporter_feedback_success",o(o({},g),{},{addInfoJson:c})),i.report2("reporter_feedback_success",t,a,r,n,s,c)})).catch((function(t){var a=t.errMsg;wx.showToast({title:a,icon:"none",duration:800}),e.submitLock=!1;var r=JSON.stringify(l),n=g.type,s=g.wecarId,c=g.userId,u=g.description,p=g.content;console.log("~~~report2:reporter_feedback_fail",o(o({},g),{},{addInfoJson:r})),i.report2("reporter_feedback_fail",n,s,c,u,p,r)}))}},resetForm:function(){this.setData({currModule:{},"formVal.type":"","formVal.content":"","formVal.description":"","formVal.imageList":[]})},goBack:function(){this.data.pagesLength>1?wx.navigateBack():wx.redirectTo({url:"/modules/car/index/index"})},upload:function(e){var o,n=this;e.currentTarget.dataset;wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album","camera"],success:(o=a(t.default.mark((function e(a){var o,i,s,c,u,l,p,d,m,f,g;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=a.tempFilePaths,i=a.tempFiles,console.log("～～～～～upload->tempFiles",i),s=o[0].split(".")[1].toLocaleLowerCase(),/(jpeg|png|jpg)/.test(s)){e.next=6;break}return wx.showToast({title:"图片格式应为jpeg、png、jpg",icon:"none"}),e.abrupt("return");case 6:wx.showLoading(),c=o[0],u=i[0].size,l=1048576,p=80;case 11:if(!(u>l&&p>10)){e.next=31;break}return e.prev=12,e.next=15,new Promise((function(e,t){wx.compressImage({src:o[0],quality:p,success:function(t){return e(t)},fail:function(e){return t(e)}})}));case 15:return d=e.sent,c=d.tempFilePath,e.next=19,new Promise((function(e){wx.getFileInfo({filePath:c,success:function(t){return e(t)}})}));case 19:m=e.sent,u=m.size,p-=10,e.next=29;break;case 24:return e.prev=24,e.t0=e.catch(12),wx.showToast({title:"图片压缩失败",icon:"none"}),wx.hideLoading(),e.abrupt("return");case 29:e.next=11;break;case 31:return e.prev=31,e.next=34,r.default.uploadImage(c,{imageType:s,userId:n.data.formVal.userId||n.data.formVal.wecarId});case 34:f=e.sent,g=n.data.formVal.imageList.concat(f),n.setData({"formVal.imageList":g}),wx.hideLoading(),wx.showToast({title:"上传成功"}),n.setData({uploadText:""}),e.next=49;break;case 42:e.prev=42,e.t1=e.catch(31),e.t1.errCode,wx.hideLoading(),wx.showToast({title:"上传失败，请稍后重试",icon:"none"});case 49:case"end":return e.stop()}}),e,null,[[12,24],[31,42]])}))),function(e){return o.apply(this,arguments)})})},removeImage:function(t){var a=t.target.dataset.idx,o=e(this.data.formVal.imageList);o.splice(a,1),this.setData({"formVal.imageList":o})},handleImagePreview:function(e){var t=e.target.dataset.idx,a=this.data.formVal.imageList;wx.previewImage({current:a[t],urls:a})},tmsAutoReport:!0,tmsReportEvents:[{name:"goBack",type:"bind:tap"},{name:"setModule",type:"bind:tap"},{name:"setDetailDesc",type:"bind:input"},{name:"clearCurrFormItem",type:"catch:tap"},{name:"handleImagePreview",type:"catch:tap"},{name:"removeImage",type:"catch:tap"},{name:"upload",type:"catch:tap"},{name:"setContact",type:"bind:input"},{name:"submitForm",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecarfeedback/pages/index/index.js'});require("modules/marketing/wecarfeedback/pages/index/index.js");$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAddrChange'])
Z([3,'addr'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./modules/marketing/wecartask/pages/address/address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
var fS=_mz(z,'tms-choose-address',['bind:addrchange',0,'class',1],[],e,s,gg)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/address/address.wxml'] = [$gwx7_XC_2, './modules/marketing/wecartask/pages/address/address.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/address/address.wxml'] = $gwx7_XC_2( './modules/marketing/wecartask/pages/address/address.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/address/address";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/address/address.js";define("modules/marketing/wecartask/pages/address/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({onAddrChange:function(){wx.navigateBack()},tmsAutoReport:!0,tmsReportEvents:[{name:"onAddrChange",type:"bind:addrchange"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/address/address.js'});require("modules/marketing/wecartask/pages/address/address.js");$gwx7_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
function gz$gwx7_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
Z([[7],[3,'showNoGold']])
Z([3,'stopTouchMove'])
Z([3,'mask-box'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_3=true;
var x=['./modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_3_1()
var oV=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,oV)
var cW=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,7,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(r,cW)
var hU=_v()
_(r,hU)
if(_oz(z,8,e,s,gg)){hU.wxVkey=1
var lY=_mz(z,'view',['catch:touchmove',9,'class',1],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,11,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
_(hU,lY)
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml'] = [$gwx7_XC_3, './modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml'] = $gwx7_XC_3( './modules/marketing/wecartask/pages/goldrecord/goldrecord.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/goldrecord/goldrecord";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/goldrecord/goldrecord.js";define("modules/marketing/wecartask/pages/goldrecord/goldrecord.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=n(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0,showNoGold:!1,recordList:[],channelStyle:""},onloadOptions:{},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),t.next=3,e.getWecarTaskConfig();case 3:return t.next=5,e.getTaskV2GoldRecord();case 5:wx.hideLoading();case 6:case"end":return t.stop()}}),a)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,r=void 0===a?0:a,n=t.navBarHeight,o=r+(void 0===n?0:n);this.setData({navFixedHeight:o})},getWecarTaskConfig:function(){var e=this;return a(t.default.mark((function a(){var n,o,s,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.getWecarTaskConfig();case 3:n=t.sent,o=n.versions,s=void 0===o?"1.0":o,i=n.channelStyle,c=void 0===i?"":i,e.setData({versions:s,channelStyle:c}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(0);case 13:case"end":return t.stop()}}),a,null,[[0,11]])})))()},getTaskV2GoldRecord:function(){var n=this;return a(t.default.mark((function a(){var o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaskV2GoldRecord();case 2:o=t.sent,s=o.map((function(t){var a=t.recordTime,r=t.ext,n=void 0===r?"":r,o=n?JSON.parse(n):{},s=new Date(a+288e5).toJSON();return s=s.substr(0,19).replace("T"," "),e(e({},t),{},{recordTime:s,ext:o,ifExt:!!n})})),n.setData({recordList:s});case 5:case"end":return t.stop()}}),a)})))()},stopTouchMove:function(){return!1},onNoGoldTap:function(){var e=this.data.showNoGold;e||r.default.report({27:"K113",30:this.onloadOptions.from}),this.setData({showNoGold:!e})},onTaskTap:function(){wx.navigateBack()},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onTaskTap",type:"catch:tap"},{name:"onNoGoldTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/goldrecord/goldrecord.js'});require("modules/marketing/wecartask/pages/goldrecord/goldrecord.js");$gwx7_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_4 || [];
function gz$gwx7_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([[7],[3,'versions']])
Z([[2,'!'],[[7],[3,'showNull']]])
Z(z[7])
Z([3,'task-warp'])
Z(z[8])
Z(z[7])
Z([[7],[3,'showNull']])
Z([[7],[3,'categoryTaskList']])
Z([3,'index'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,'share']],[[6],[[6],[[7],[3,'item']],[3,'taskList']],[3,'length']]])
Z([a,[[6],[[7],[3,'item']],[3,'categoryKey']],[3,' bmw-category']])
Z(z[17][1])
Z(z[7])
Z([3,'taskIndex'])
Z([3,'taskItem'])
Z([[6],[[7],[3,'item']],[3,'taskList']])
Z(z[20])
Z([3,'item-icon'])
Z(z[7])
Z(z[7])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'exclusiveValue']],[[6],[[7],[3,'item']],[3,'exclusiveName']]])
Z(z[7])
Z([[6],[[6],[[7],[3,'item']],[3,'taskList']],[3,'length']])
Z([a,z[17][1],z[17][2]])
Z(z[17][1])
Z(z[7])
Z([1,false])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[20])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'taskItem']],[3,'taskId']],[[6],[[7],[3,'OfficialTask']],[3,'taskId']]],[[2,'!=='],[[6],[[7],[3,'taskItem']],[3,'taskId']],[[6],[[7],[3,'invite']],[3,'taskId']]]])
Z(z[27])
Z(z[7])
Z([3,'onExchangeShop'])
Z([3,'exchange-shop'])
Z([[2,'&&'],[[7],[3,'versions']],[[7],[3,'showSpecial']]])
Z(z[7])
Z([[7],[3,'firstGold']])
Z([3,'stopTouchMove'])
Z([3,'mask-box'])
Z(z[7])
Z([[7],[3,'showTaskSuccess']])
Z(z[46])
Z(z[47])
Z(z[7])
Z([[2,'||'],[[2,'==='],[[7],[3,'uploadText']],[1,'zhijia']],[[2,'==='],[[7],[3,'uploadText']],[1,'exterior']]])
Z(z[46])
Z(z[47])
Z(z[7])
Z([[7],[3,'showYdayResult']])
Z(z[46])
Z(z[47])
Z([3,'yday-box'])
Z(z[7])
Z([[7],[3,'ydayTaskList']])
Z(z[15])
Z([3,'yday-task-item'])
Z(z[7])
Z([3,'yday-right'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'TASK_DONE']])
Z(z[7])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'TASK_TRY_FAILED']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'TASK_FAILED']]])
Z([[7],[3,'showSpecialMask']])
Z(z[46])
Z(z[47])
Z(z[7])
Z([[7],[3,'channelNot']])
Z(z[46])
Z(z[47])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_4=true;
var x=['./modules/marketing/wecartask/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_4_1()
var c8=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,c8)
var h9=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,7,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,8,e,s,gg)){cAB.wxVkey=1
var lCB=_v()
_(cAB,lCB)
if(_oz(z,9,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
}
var aDB=_n('view')
_rz(z,aDB,'class',10,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,11,e,s,gg)){tEB.wxVkey=1
var bGB=_v()
_(tEB,bGB)
if(_oz(z,12,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,13,e,s,gg)){eFB.wxVkey=1
}
var oHB=_v()
_(aDB,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_v()
_(cLB,oNB)
if(_oz(z,16,fKB,oJB,gg)){oNB.wxVkey=1
var cOB=_mz(z,'view',['class',17,'id',1],[],fKB,oJB,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,19,fKB,oJB,gg)){oPB.wxVkey=1
}
var aRB=_v()
_(cOB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_n('view')
_rz(z,oXB,'class',24,bUB,eTB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,25,bUB,eTB,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,26,bUB,eTB,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,22,tSB,fKB,oJB,gg,aRB,'taskItem','taskIndex','taskIndex')
var lQB=_v()
_(cOB,lQB)
if(_oz(z,27,fKB,oJB,gg)){lQB.wxVkey=1
var h1B=_v()
_(lQB,h1B)
if(_oz(z,28,fKB,oJB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(oNB,cOB)
}
else if(_oz(z,29,fKB,oJB,gg)){oNB.wxVkey=2
var o2B=_mz(z,'view',['class',30,'id',1],[],fKB,oJB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,32,fKB,oJB,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(o2B,o4B)
if(_oz(z,33,fKB,oJB,gg)){o4B.wxVkey=1
}
var a6B=_v()
_(o2B,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_v()
_(o0B,oBC)
if(_oz(z,38,b9B,e8B,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
return o0B
}
a6B.wxXCkey=2
_2z(z,36,t7B,fKB,oJB,gg,a6B,'taskItem','taskIndex','taskIndex')
var l5B=_v()
_(o2B,l5B)
if(_oz(z,39,fKB,oJB,gg)){l5B.wxVkey=1
var fCC=_v()
_(l5B,fCC)
if(_oz(z,40,fKB,oJB,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
}
c3B.wxXCkey=1
o4B.wxXCkey=1
l5B.wxXCkey=1
_(oNB,o2B)
}
oNB.wxXCkey=1
return cLB
}
oHB.wxXCkey=2
_2z(z,14,xIB,e,s,gg,oHB,'item','index','index')
tEB.wxXCkey=1
eFB.wxXCkey=1
_(h9,aDB)
var cDC=_mz(z,'view',['catchtap',41,'class',1],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,43,e,s,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(h9,cDC)
var oBB=_v()
_(h9,oBB)
if(_oz(z,44,e,s,gg)){oBB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
_(r,h9)
var e2=_v()
_(r,e2)
if(_oz(z,45,e,s,gg)){e2.wxVkey=1
var oFC=_mz(z,'view',['catch:touchmove',46,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,48,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(e2,oFC)
}
var b3=_v()
_(r,b3)
if(_oz(z,49,e,s,gg)){b3.wxVkey=1
var oHC=_mz(z,'view',['catch:touchmove',50,'class',1],[],e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,52,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(b3,oHC)
}
var o4=_v()
_(r,o4)
if(_oz(z,53,e,s,gg)){o4.wxVkey=1
var aJC=_mz(z,'view',['catch:touchmove',54,'class',1],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,56,e,s,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
_(o4,aJC)
}
var x5=_v()
_(r,x5)
if(_oz(z,57,e,s,gg)){x5.wxVkey=1
var eLC=_mz(z,'view',['catch:touchmove',58,'class',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',60,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,61,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_n('view')
_rz(z,cUC,'class',64,cRC,fQC,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,65,cRC,fQC,gg)){oVC.wxVkey=1
}
var lWC=_n('view')
_rz(z,lWC,'class',66,cRC,fQC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,67,cRC,fQC,gg)){aXC.wxVkey=1
var eZC=_v()
_(aXC,eZC)
if(_oz(z,68,cRC,fQC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,69,cRC,fQC,gg)){tYC.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
_(cUC,lWC)
oVC.wxXCkey=1
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=2
_2z(z,62,oPC,e,s,gg,xOC,'item','index','index')
oNC.wxXCkey=1
_(eLC,bMC)
_(x5,eLC)
}
var o6=_v()
_(r,o6)
if(_oz(z,70,e,s,gg)){o6.wxVkey=1
var b1C=_mz(z,'view',['catch:touchmove',71,'class',1],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,73,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(o6,b1C)
}
var f7=_v()
_(r,f7)
if(_oz(z,74,e,s,gg)){f7.wxVkey=1
var x3C=_mz(z,'view',['catch:touchmove',75,'class',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,77,e,s,gg)){o4C.wxVkey=1
}
o4C.wxXCkey=1
_(f7,x3C)
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/index/index.wxml'] = [$gwx7_XC_4, './modules/marketing/wecartask/pages/index/index.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/index/index.wxml'] = $gwx7_XC_4( './modules/marketing/wecartask/pages/index/index.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/index/index.js";define("modules/marketing/wecartask/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=s(require("../../../../../@babel/runtime/regenerator")),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var o=null;Page({data:{versions:"",navFixedHeight:0,scrollTop:0,goldCoin:0,hour:"0",minute:"0",seconds:"0",categoryTaskList:[],firstGold:!1,categorySelected:"YT_ZJ_THREE",showTaskSuccess:!1,showTaskSuccessTime:0,taskSuccessMsg:"我知道了",uploadText:"",uploadId:"",OfficialTask:{},showOfficial:!1,followStatus:!1,showYdayResult:!1,ydayTaskCount:0,ydayGold:0,invite:{},taskEnd:!1,channelStyle:"",showSpecial:!1,showSpecialMask:!1,ydayTaskList:[],channelNot:!1,showNull:!0},config:{},endTime:0,userId:"",currentCar:{},cars:[],onloadOptions:{},channelConfig:[],channelContent:"",exclusiveList:[],showSpecialNum:0,onLoad:function(){var e=arguments,t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:{},t.onloadOptions=r,wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage"]});case 3:case"end":return a.stop()}}),n)})))()},onShow:function(){var e=this;return n(a.default.mark((function t(){var n,s,o;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.onloadOptions.channelstr&&r.default.setChannel(e.onloadOptions.channelstr),wx.showLoading(),e.countDown(),t.next=5,e.getCunrentCar();case 5:return t.next=7,r.default.taskV2Open();case 7:return t.next=9,e.getTaskV2GoldBalance();case 9:return t.next=11,e.getWecarTaskConfig();case 11:return t.next=13,e.specialWeek();case 13:return t.next=15,Promise.all([e.getTaskList(),e.getYdayResult()]);case 15:return t.next=17,e.getUserOfficialFollowStatus();case 17:return t.next=19,getApp({allowDefault:!0}).tms.getLoginInfo();case 19:n=t.sent,s=n.userId,o=void 0===s?"":s,e.userId=o,e.obCategory(),wx.hideLoading(),r.default.report({27:"K116",30:e.onloadOptions.from});case 26:case"end":return t.stop()}}),t)})))()},onHide:function(){clearInterval(o)},getTaskList:function(){var e=this;return n(a.default.mark((function n(){var s,o,c,i,u,l,d,f,p,h,v,k,w,g,T,m,x,S;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,r.default.getTaskV2List();case 2:s=a.sent,o=s.endTime,c=void 0===o?0:o,i=s.categoryTaskList,u=void 0===i?[]:i,e.endTime=c,l=e.config,d=l.officialTask,f=void 0===d?{taskId:""}:d,p=l.zhijiaTask,h=void 0===p?{taskId:""}:p,v=l.exteriorTask,k=void 0===v?{taskId:""}:v,w=l.invite,g=void 0===w?{taskId:""}:w,T={},m=!0,x=u.map((function(a){var n=a.categoryKey,r=void 0===n?"":n,s=a.taskList,o=void 0===s?[]:s;m&&(m=!o.length);var c=o.map((function(e){return f.taskId===e.taskId?(T=t(t({},e),f),t(t({},e),f)):h.taskId===e.taskId?t(t({},e),h):k.taskId===e.taskId?t(t({},e),k):e})),i=e.exclusiveList.find((function(e){return e.categoryKey===r}));return t(t({},a),{},{taskList:c},i)})),S=(new Date).getTime(),e.setData({OfficialTask:T,categoryTaskList:x,invite:g,taskEnd:S>=c,showNull:m});case 14:case"end":return a.stop()}}),n)})))()},getWecarTaskConfig:function(){var t=this;return n(a.default.mark((function n(){var s,o,c,i,u,l,d,f,p,h,v;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,r.default.getWecarTaskConfig();case 3:s=a.sent,o=s.channel,c=void 0===o?[]:o,i=s.versions,u=void 0===i?"1.0":i,l=s.channelStyle,d=void 0===l?"":l,f=s.exclusiveList,p=void 0===f?[]:f,h=s.channelContent,v=void 0===h?"":h,t.config=s,t.exclusiveList=p,t.channelContent=v,t.channelConfig=e(c),t.setData({versions:u,channelStyle:d}),a.next=14;break;case 12:a.prev=12,a.t0=a.catch(0);case 14:case"end":return a.stop()}}),n,null,[[0,12]])})))()},getTaskV2GoldBalance:function(){var e=this;return n(a.default.mark((function t(){var n,s,o,c,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaskV2GoldBalance();case 2:n=t.sent,s=n.balance,o=void 0===s?0:s,c=n.isFirst,i=void 0===c?0:c,e.setData({goldCoin:o,firstGold:!!i});case 8:case"end":return t.stop()}}),t)})))()},getCunrentCar:function(){var e=this;return n(a.default.mark((function t(){var n,s,o;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.currentCarService.getCarList();case 2:if(t.t0=t.sent,t.t0){t.next=5;break}t.t0=[];case 5:n=t.t0,e.cars=n,s=e.onloadOptions.wecarId||r.default.currentCarService.getCarInfo().wecarId,o=n.length?n[0]:{},e.currentCar=n.find((function(e){return e.wecarId===s}))||o,r.default.currentCarService.setCarInfo(e.currentCar);case 11:case"end":return t.stop()}}),t)})))()},onExchangeShop:function(e){var t=e.currentTarget.dataset,a=t.first,n=void 0===a?"":a,s=t.special;(void 0===s?"":s)&&this.setData({showSpecialMask:!1}),n?r.default.report({27:"K108",30:this.onloadOptions.from}):r.default.report({27:"K107",30:this.onloadOptions.from,31:this.data.goldCoin}),wx.navigateTo({url:"/modules/marketing/wecartask/pages/shop/shop?from=wecarTaskIndex"})},onGoldRecord:function(){r.default.report({27:"K112",30:this.onloadOptions.from}),wx.navigateTo({url:"/modules/marketing/wecartask/pages/goldrecord/goldrecord?from=wecarTaskIndex"})},onTaskRule:function(){wx.navigateTo({url:"/modules/marketing/wecartask/pages/taskrule/taskrule?from=wecarTaskIndex"})},onRankingTap:function(e){var t=e.currentTarget.dataset.type,a=void 0===t?"":t;r.default.report({27:"K106",30:this.onloadOptions.from,31:a}),wx.navigateTo({url:"/modules/marketing/wecartask/pages/ranking/ranking?from=wecarTaskIndex&toRanking=".concat(a)})},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},obCategory:function(){var e=this;this.exclusiveList.forEach((function(t){var a=e.createIntersectionObserver(),n=t.categoryKey,r=void 0===n?"":n;a.relativeTo(".top-fixed").observe(".".concat(r),(function(t){t.intersectionRatio>0&&e.setData({categorySelected:r})}))}))},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},countDown:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,c,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=(new Date).getTime(),r=Math.ceil(n/1e3),(s=new Date(n+864e5)).setHours(0),s.setMinutes(0),s.setSeconds(0),s.setMilliseconds(0),c=Math.ceil(s.getTime()/1e3),i=c-r||86400,o=setInterval((function(){var t=Math.floor(i/3600),a=i-3600*t,n=Math.floor(a/60),r=a-60*n;e.setData({hour:t,minute:n,seconds:r}),i=0===--i?86400:i}),1e3);case 10:case"end":return t.stop()}}),t)})))()},scrollTo:function(e){var t=this;return n(a.default.mark((function n(){var r,s,o,c;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.target.dataset,s=(void 0===r?{}:r).itemid,o=void 0===s?"":s,c=t.data.categorySelected,o!==(void 0===c?"":c)){a.next=5;break}return a.abrupt("return");case 5:if(o!==t.exclusiveList[0].categoryKey){a.next=10;break}if(!(t.data.scrollTop<460)){a.next=8;break}return a.abrupt("return");case 8:return wx.pageScrollTo({duration:300,scrollTop:0}),a.abrupt("return");case 10:return a.next=12,new Promise((function(e){return wx.pageScrollTo({duration:300,selector:"#".concat(o),success:e})}));case 12:t.setData({categorySelected:o});case 13:case"end":return a.stop()}}),n)})))()},asyncTaskStatus:function(e){var t=this;return n(a.default.mark((function n(){var s,o,c,i,u,l,d,f,p,h,v,k,w,g,T,m,x;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=e.currentTarget.dataset,o=s.id,c=s.status,i=void 0===c?"TASK_TODO":c,u=s.type,l=void 0===u?"":u,d=t.currentCar,f=d.channel,p=void 0===f?"":f,h=d.plate,v=void 0===h?"":h,k=(new Date).getTime(),t.channelConfig.includes(p)&&k<t.endTime){a.next=12;break}if(!(k<t.endTime)){a.next=9;break}return t.setData({channelNot:!0}),a.abrupt("return");case 9:return wx.showModal({title:"通知",showCancel:!1,confirmText:"我知道了",content:"活动已经下线，敬请期待下期"}),r.default.report({27:"K105",30:t.onloadOptions.from,31:"fail",32:o}),a.abrupt("return");case 12:if("TASK_TODO"===i){a.next=15;break}return l&&"TASK_DOING"===i&&t.setData({uploadText:l,uploadId:o}),a.abrupt("return");case 15:return w=v||"",g=t.onloadOptions.inviteUserId,T=void 0===g?"":g,a.prev=17,a.next=20,r.default.setTaskV2Status({taskId:"".concat(o),target:2,amount:0,inviteUserId:T});case 20:t.showTaskSuccess(),t.getTaskList(),r.default.report({27:"K105",30:t.onloadOptions.from,31:"success",32:o}),a.next=31;break;case 25:a.prev=25,a.t0=a.catch(17),m=a.t0.errCode,x=3===m?"当前车辆 ".concat(w," 已有其他用户正在执行福利任务，请登录其他车辆参与活动。"):"领取任务失败,请稍后重试",wx.showModal({title:"通知",showCancel:!1,confirmText:"知道了",content:x}),r.default.report({27:"K105",30:t.onloadOptions.from,31:"fail",32:o});case 31:case"end":return a.stop()}}),n,null,[[17,25]])})))()},showTaskSuccess:function(){var e=!1,t=this.data.channelStyle,a=void 0===t?"":t,n=wx.getStorageSync("show".concat(a,"TaskV2SuccessDate"))||"",r=wx.getStorageSync("show".concat(a,"TaskV2SuccessNum"))||0,s=(new Date).toJSON().substr(0,10),o=0,c="不再提示";if(n<s&&r<2){n||r||(o=5,c="我知道了");try{wx.setStorageSync("show".concat(a,"TaskV2SuccessDate"),s),wx.setStorageSync("show".concat(a,"TaskV2SuccessNum"),r+1)}catch(e){}e=!0}if(e)return this.setData({showTaskSuccess:e,taskSuccessMsg:c}),void this.initShowTime(o);wx.showToast({title:"领取成功",icon:"success",duration:2e3})},initShowTime:function(e){var t=this;if(5===e){this.setData({showTaskSuccessTime:e});var a=setInterval((function(){var e=t.data.showTaskSuccessTime;0===e&&clearInterval(a),t.setData({showTaskSuccessTime:e-1})}),1e3)}},onTaskSuccessTap:function(e){var t=e.currentTarget.dataset.show;this.setData({showTaskSuccess:t})},stopTouchMove:function(){return!1},closeUploadTask:function(){this.setData({uploadText:"",uploadId:""})},uploadImage:function(e){var t,s=this,o=e.currentTarget.dataset.id;wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album","camera"],success:(t=n(a.default.mark((function e(t){var n,c,i,u;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.tempFilePaths,c=n[0].split(".")[1].toLocaleLowerCase(),/(jpeg|png|jpg)/.test(c)){e.next=5;break}return wx.showToast({title:"图片格式应为jpeg、png、jpg",icon:"none"}),e.abrupt("return");case 5:return e.prev=6,e.next=9,r.default.uploadTaskImage(n[0],{imageType:c,taskId:o});case 9:return wx.showToast({title:"审核通过"}),e.next=12,s.getTaskList();case 12:s.setData({uploadText:""}),e.next=22;break;case 15:e.prev=15,e.t0=e.catch(6),i=e.t0.errCode,u="请求处理异常，请稍后重试",7===(void 0===i?-1:i)&&(u="抱歉您上传的话题截图中不包含“腾讯随行”，“鹅斯基”内容。请确认截图内容后重新上传"),wx.showToast({title:u,icon:"none"});case 22:case"end":return e.stop()}}),e,null,[[6,15]])}))),function(e){return t.apply(this,arguments)})})},getUserOfficialFollowStatus:function(){var e=this;return n(a.default.mark((function t(){var n,s,o,c,i,u,l,d,f,p;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=!1,s=!1,o=e.data.OfficialTask.status,c=void 0===o?"TASK_TODO":o,i=getApp({allowDefault:!0}),u=i.tms.getEnvInfo(),l=u.client,d=void 0===l?"":l,t.prev=5,t.next=8,r.default.getUserOfficialFollowStatus({oaName:d});case 8:f=t.sent,p=f.followStatus,n="TASK_TODO"===c&&p,s=p,t.next=16;break;case 14:t.prev=14,t.t0=t.catch(5);case 16:e.setData({showOfficial:!n,followStatus:s});case 17:case"end":return t.stop()}}),t,null,[[5,14]])})))()},getYdayResult:function(){var t=this;return n(a.default.mark((function n(){var s,o,c,i,u,l,d,f,p,h,v,k,w,g,T,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s=t.data.showSpecialMask,o=void 0!==s&&s,c=(new Date).getHours(),i=(new Date).toJSON().substr(0,10),u=t.data.channelStyle,l=void 0===u?"":u,d=wx.getStorageSync("show".concat(l,"YdayDate"))||"",f=!1,p=[],a.prev=7,!(i>d&&c>10)||o){a.next=22;break}return a.next=11,r.default.getTaskV2Sum();case 11:h=a.sent,v=h.completed,k=void 0===v?0:v,w=h.coinSum,g=void 0===w?0:w,T=h.cardList,m=void 0===T?[]:T,t.setData({ydayTaskCount:k,ydayGold:g}),wx.setStorageSync("show".concat(l,"YdayDate"),i),p=e(m),f=!!p.length;case 22:a.next=26;break;case 24:a.prev=24,a.t0=a.catch(7);case 26:t.setData({showYdayResult:f,ydayTaskList:p});case 27:case"end":return a.stop()}}),n,null,[[7,24]])})))()},syncOfficialTask:function(e){var t=this;return n(a.default.mark((function n(){var s,o;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=t.data.OfficialTask.taskId,o=void 0===s?"":s,a.prev=1,a.next=4,r.default.syncOfficialTaskStatus({target:e,taskId:o});case 4:return a.next=6,t.getTaskList();case 6:a.next=14;break;case 8:if(a.prev=8,a.t0=a.catch(1),-1!==a.t0.errCode){a.next=14;break}return a.next=14,t.getTaskList();case 14:case"end":return a.stop()}}),n,null,[[1,8]])})))()},getOfficialTask:function(e){var t=this.data.OfficialTask.status,a=void 0===t?"TASK_TODO":t;if("TASK_TODO"===a)this.asyncTaskStatus(e);else if("TASK_DOING"===a&&!this.data.followStatus){wx.navigateTo({url:"".concat("/modules/x/webcontainer/webcontainer","?url=").concat(encodeURIComponent("http://mp.weixin.qq.com/s?__biz=MzAxMjQ4NjkwMA==&mid=100004410&idx=1&sn=2206c75fdbdc4c4859a37d0643f96542&chksm=1bb043a12cc7cab794a226a9e20ea5f2d25832adc4999ef11e85cc01b11b8229031de29c3229#rd"))})}},onShareAppMessage:function(){r.default.report({27:"K114"});var e=this.config,t=e.share,a=void 0===t?{}:t,n=e.channelStyle,s=void 0===n?"":n,o=a.title,c=void 0===o?"":o,i=a.imageUrl;return{title:c,imageUrl:void 0===i?"":i,path:"/launch/launch?target=wecarTaskIndex&channelstr=".concat(s,"&from=appMessage&inviteUserId=").concat(this.userId)}},showFirstGold:function(e){var t=this;return n(a.default.mark((function n(){var r,s,o;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.currentTarget.dataset,s=r.type,o=void 0===s?"":s,t.setData({firstGold:!1}),!o){a.next=6;break}return a.next=6,t.specialWeek();case 6:case"end":return a.stop()}}),n)})))()},specialWeek:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,o,c,i,u,l,d,f,p,h;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=e.config,r=n.specialStart,s=void 0===r?"":r,o=n.specialEnd,c=void 0===o?"":o,i=e.data.firstGold,u=void 0!==i&&i,l=(new Date).getTime(),d=new Date(s).getTime(),f=new Date(c).getTime(),p=!1,h=!1,l>=d&&l<=f&&(p=!0,(h=!u&&!e.showSpecialNum)&&(e.showSpecialNum=1)),e.setData({showSpecial:p,showSpecialMask:h});case 9:case"end":return t.stop()}}),t)})))()},onSpecialCloseTap:function(e){var t=this;return n(a.default.mark((function n(){var r,s,o;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.currentTarget.dataset,s=r.type,o=void 0===s?"":s,t.setData({showSpecialMask:!1}),!o){a.next=6;break}return a.next=6,t.getYdayResult();case 6:case"end":return a.stop()}}),n)})))()},onMyTaskTap:function(){wx.navigateTo({url:"/modules/marketing/wecartask/pages/mytask/mytask?from=wecarTaskIndex"})},onYdayClose:function(){this.setData({showYdayResult:!1})},onChannelNotClose:function(){this.setData({channelNot:!1})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onExchangeShop",type:"catch:tap"},{name:"asyncTaskStatus",type:"catch:tap"},{name:"onRankingTap",type:"catch:tap"},{name:"getOfficialTask",type:"catch:tap"},{name:"onMyTaskTap",type:"catch:tap"},{name:"onTaskRule",type:"catch:tap"},{name:"onGoldRecord",type:"catch:tap"},{name:"showFirstGold",type:"catch:tap"},{name:"onTaskSuccessTap",type:"catch:tap"},{name:"uploadImage",type:"catch:tap"},{name:"closeUploadTask",type:"catch:tap"},{name:"onYdayClose",type:"catch:tap"},{name:"onSpecialCloseTap",type:"catch:tap"},{name:"onChannelNotClose",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/index/index.js'});require("modules/marketing/wecartask/pages/index/index.js");$gwx7_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
function gz$gwx7_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'kaishu']],[1,'story']])
Z([3,'onReportPageTouch'])
Z([3,'story'])
Z([[7],[3,'versions']])
Z([[2,'==='],[[7],[3,'kaishu']],[1,'sinology']])
Z(z[3])
Z(z[3])
Z([[7],[3,'showMask']])
Z([3,'stopTouchMove'])
Z([3,'hideMask'])
Z([3,'mask-box'])
Z([3,'showMask'])
Z([3,'drawer-container'])
Z(z[3])
Z([3,'drawer-content'])
Z([[7],[3,'drawerSuccess']])
Z([[6],[[7],[3,'drawerData']],[3,'singleKeys']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'cardNumber']])
Z([3,'copyCard'])
Z([3,'card-right'])
Z(z[18])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'cardSecret']])
Z(z[19])
Z(z[20])
Z(z[23])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_5=true;
var x=['./modules/marketing/wecartask/pages/kaishu/kaishu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_5_1()
var c6C=_v()
_(r,c6C)
if(_oz(z,0,e,s,gg)){c6C.wxVkey=1
var o8C=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,3,e,s,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(c6C,o8C)
}
else if(_oz(z,4,e,s,gg)){c6C.wxVkey=2
var o0C=_v()
_(c6C,o0C)
if(_oz(z,5,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
}
else{c6C.wxVkey=3
var lAD=_v()
_(c6C,lAD)
if(_oz(z,6,e,s,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
}
var h7C=_v()
_(r,h7C)
if(_oz(z,7,e,s,gg)){h7C.wxVkey=1
var aBD=_mz(z,'view',['catch:touchmove',8,'catchtap',1,'class',2],[],e,s,gg)
var tCD=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,13,e,s,gg)){eDD.wxVkey=1
}
var bED=_n('view')
_rz(z,bED,'class',14,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,15,e,s,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_v()
_(hKD,cMD)
if(_oz(z,18,cJD,fID,gg)){cMD.wxVkey=1
var lOD=_mz(z,'view',['catchtap',19,'class',1,'data-copy',2],[],cJD,fID,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,22,cJD,fID,gg)){aPD.wxVkey=1
}
aPD.wxXCkey=1
_(cMD,lOD)
}
var oND=_v()
_(hKD,oND)
if(_oz(z,23,cJD,fID,gg)){oND.wxVkey=1
var tQD=_mz(z,'view',['catchtap',24,'class',1,'data-copy',2],[],cJD,fID,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,27,cJD,fID,gg)){eRD.wxVkey=1
}
eRD.wxXCkey=1
_(oND,tQD)
}
cMD.wxXCkey=1
oND.wxXCkey=1
return hKD
}
xGD.wxXCkey=2
_2z(z,16,oHD,e,s,gg,xGD,'item','index','index')
}
else{oFD.wxVkey=2
}
oFD.wxXCkey=1
_(tCD,bED)
eDD.wxXCkey=1
_(aBD,tCD)
_(h7C,aBD)
}
c6C.wxXCkey=1
h7C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/kaishu/kaishu.wxml'] = [$gwx7_XC_5, './modules/marketing/wecartask/pages/kaishu/kaishu.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/kaishu/kaishu.wxml'] = $gwx7_XC_5( './modules/marketing/wecartask/pages/kaishu/kaishu.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/kaishu/kaishu";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/kaishu/kaishu.js";define("modules/marketing/wecartask/pages/kaishu/kaishu.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=n(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",kaishu:"",showMask:!1,drawerSuccess:!1,drawerData:{},goldCoin:0},onloadOptions:{},endTask:!1,onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e;var t=e.kaishu,a=void 0===t?"":t,r=e.drawerData,n=void 0===r?"":r;this.setData({kaishu:a,drawerData:JSON.parse(n)})},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getWecarTaskConfig();case 2:return t.next=4,e.getTaskV2GoldBalance();case 4:return t.next=6,e.getTaskList();case 6:case"end":return t.stop()}}),a)})))()},getTaskList:function(){var e=this;return a(t.default.mark((function a(){var n,s,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaskV2List();case 2:n=t.sent,s=n.endTime,o=void 0===s?0:s,i=(new Date).getTime(),e.endTask=i>=o;case 7:case"end":return t.stop()}}),a)})))()},getTaskV2GoldBalance:function(){var e=this;return a(t.default.mark((function a(){var n,s,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaskV2GoldBalance();case 2:n=t.sent,s=n.balance,o=void 0===s?0:s,e.setData({goldCoin:o});case 6:case"end":return t.stop()}}),a)})))()},getWecarTaskConfig:function(){var e=this;return a(t.default.mark((function a(){var n,s,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.getWecarTaskConfig();case 3:n=t.sent,s=n.versions,o=void 0===s?"1.0":s,e.setData({versions:o}),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),a,null,[[0,9]])})))()},exchangeGood:function(){var e=this.data.drawerData,t=e.quota,a=void 0===t?0:t,r=e.coinCost,n=void 0===r?0:r,s=e.todayExchanged,o=void 0===s?0:s,i="";if(a||(i="该奖品已兑换完，换个奖品试试吧～ "),o&&(i="今天已兑换该奖品，明天再来吧～"),a&&!o)return this.data.goldCoin<n?this.endTask?void wx.showToast({title:"金币不足～ ",icon:"none"}):void wx.showToast({title:"金币不足 快去执行任务吧～ ",icon:"none"}):void this.setData({showMask:!0});wx.showToast({title:i,icon:"none"})},hideMask:function(){this.setData({showMask:!1,drawerSuccess:!1})},stopTouchMove:function(){return!1},onDrawerTap:function(){var e=this;return a(t.default.mark((function a(){var r;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.drawerSuccess,!(void 0!==r&&r)){t.next=4;break}return e.setData({showMask:!1,drawerSuccess:!1}),t.abrupt("return");case 4:return t.next=6,e.exchangeCardList();case 6:case"end":return t.stop()}}),a)})))()},exchangeCardList:function(){var n=this;return a(t.default.mark((function a(){var s,o,i,c,u,d,f,h;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),s=n.data.drawerData,i=(o=void 0===s?{}:s).id,c=o.CardMultiKeyInfo,u=(void 0===c?{}:c).id,t.prev=4,t.next=7,r.default.exchangeCardList({commodityId:i,cardMultiKeyId:u});case 7:d=t.sent,f=d.singleKeys,h=void 0===f?[]:f,n.setData({drawerSuccess:!0,drawerData:e(e({},o),{},{singleKeys:h,todayExchanged:1})}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(4),wx.showToast({title:"兑换失败",icon:"none"});case 16:wx.hideLoading();case 17:case"end":return t.stop()}}),a,null,[[4,13]])})))()},copyCard:function(e){var t=e.currentTarget.dataset.copy,a=void 0===t?"":t;wx.setClipboardData({data:a})},tmsAutoReport:!0,tmsReportEvents:[{name:"exchangeGood",type:"catch:tap"},{name:"hideMask",type:"catch:tap"},{name:"copyCard",type:"catch:tap"},{name:"onDrawerTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/kaishu/kaishu.js'});require("modules/marketing/wecartask/pages/kaishu/kaishu.js");$gwx7_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_6 || [];
function gz$gwx7_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
Z([3,'myprize-list'])
Z([[6],[[7],[3,'myPrizeList']],[3,'length']])
Z([[7],[3,'myPrizeList']])
Z([3,'index'])
Z([3,'item-left'])
Z(z[7])
Z([3,'item-content'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'category']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'category']],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'category']],[1,6]])
Z([[7],[3,'showMask']])
Z([3,'stopTouchMove'])
Z([3,'hideMask'])
Z([3,'mask-box'])
Z([3,'drawer-container'])
Z(z[7])
Z([3,'drawer-content'])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,3]])
Z([[6],[[6],[[7],[3,'drawerData']],[3,'cardKeyRsp']],[3,'cardNumber']])
Z([3,'copyCard'])
Z([3,'card-right'])
Z(z[26])
Z(z[7])
Z([[6],[[6],[[7],[3,'drawerData']],[3,'cardKeyRsp']],[3,'cardSecret']])
Z(z[27])
Z(z[28])
Z(z[31])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,4]])
Z([[6],[[6],[[7],[3,'drawerData']],[3,'cardMultiKeyRsp']],[3,'singleKeys']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'cardNumber']])
Z(z[27])
Z(z[28])
Z(z[39])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'cardSecret']])
Z(z[27])
Z(z[28])
Z(z[44])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,6]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_6=true;
var x=['./modules/marketing/wecartask/pages/myprize/myprize.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_6_1()
var xUD=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,xUD)
var oVD=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,7,e,s,gg)){fWD.wxVkey=1
}
var cXD=_n('view')
_rz(z,cXD,'class',8,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,9,e,s,gg)){hYD.wxVkey=1
var oZD=_v()
_(hYD,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_n('view')
_rz(z,e6D,'class',12,l3D,o2D,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,13,l3D,o2D,gg)){b7D.wxVkey=1
}
var o8D=_n('view')
_rz(z,o8D,'class',14,l3D,o2D,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,15,l3D,o2D,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,16,l3D,o2D,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(o8D,fAE)
if(_oz(z,17,l3D,o2D,gg)){fAE.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
_(e6D,o8D)
b7D.wxXCkey=1
_(a4D,e6D)
return a4D
}
oZD.wxXCkey=2
_2z(z,10,c1D,e,s,gg,oZD,'item','index','index')
}
else{hYD.wxVkey=2
}
hYD.wxXCkey=1
_(oVD,cXD)
fWD.wxXCkey=1
_(r,oVD)
var oTD=_v()
_(r,oTD)
if(_oz(z,18,e,s,gg)){oTD.wxVkey=1
var cBE=_mz(z,'view',['catch:touchmove',19,'catchtap',1,'class',2],[],e,s,gg)
var hCE=_n('view')
_rz(z,hCE,'class',22,e,s,gg)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,23,e,s,gg)){oDE.wxVkey=1
}
var cEE=_n('view')
_rz(z,cEE,'class',24,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,25,e,s,gg)){oFE.wxVkey=1
var lGE=_v()
_(oFE,lGE)
if(_oz(z,26,e,s,gg)){lGE.wxVkey=1
var tIE=_mz(z,'view',['catchtap',27,'class',1,'data-copy',2],[],e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,30,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
_(lGE,tIE)
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,31,e,s,gg)){aHE.wxVkey=1
var bKE=_mz(z,'view',['catchtap',32,'class',1,'data-copy',2],[],e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,35,e,s,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
_(aHE,bKE)
}
lGE.wxXCkey=1
aHE.wxXCkey=1
}
else if(_oz(z,36,e,s,gg)){oFE.wxVkey=2
var xME=_v()
_(oFE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
if(_oz(z,39,cPE,fOE,gg)){cSE.wxVkey=1
var lUE=_mz(z,'view',['catchtap',40,'class',1,'data-copy',2],[],cPE,fOE,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,43,cPE,fOE,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
_(cSE,lUE)
}
var oTE=_v()
_(hQE,oTE)
if(_oz(z,44,cPE,fOE,gg)){oTE.wxVkey=1
var tWE=_mz(z,'view',['catchtap',45,'class',1,'data-copy',2],[],cPE,fOE,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,48,cPE,fOE,gg)){eXE.wxVkey=1
}
eXE.wxXCkey=1
_(oTE,tWE)
}
cSE.wxXCkey=1
oTE.wxXCkey=1
return hQE
}
xME.wxXCkey=2
_2z(z,37,oNE,e,s,gg,xME,'item','index','index')
}
else if(_oz(z,49,e,s,gg)){oFE.wxVkey=3
}
else if(_oz(z,50,e,s,gg)){oFE.wxVkey=4
}
oFE.wxXCkey=1
_(hCE,cEE)
oDE.wxXCkey=1
_(cBE,hCE)
_(oTD,cBE)
}
oTD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/myprize/myprize.wxml'] = [$gwx7_XC_6, './modules/marketing/wecartask/pages/myprize/myprize.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/myprize/myprize.wxml'] = $gwx7_XC_6( './modules/marketing/wecartask/pages/myprize/myprize.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/myprize/myprize";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/myprize/myprize.js";define("modules/marketing/wecartask/pages/myprize/myprize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=r(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0,myPrizeList:[]},onloadOptions:{},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),t.next=3,e.getWecarTaskConfig();case 3:return t.next=5,e.getMyPrizeList();case 5:wx.hideLoading();case 6:case"end":return t.stop()}}),a)})))()},getWecarTaskConfig:function(){var e=this;return a(t.default.mark((function a(){var r,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.getWecarTaskConfig();case 3:r=t.sent,o=r.versions,i=void 0===o?"1.0":o,e.setData({versions:i}),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(0);case 11:case"end":return t.stop()}}),a,null,[[0,9]])})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,o=n+(void 0===r?0:r);this.setData({navFixedHeight:o})},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},stopTouchMove:function(){return!1},getMyPrizeList:function(){var r=this;return a(t.default.mark((function a(){var o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.default.getMyPrizeList();case 2:o=t.sent,i=o.map((function(t){var a=t.successDesc,n=void 0===a?"":a,r=t.name,o=void 0===r?"":r,i=n.split("|"),s=o.split("|");return e(e({},t),{},{successDesc:i,name:s})})),r.setData({myPrizeList:i});case 5:case"end":return t.stop()}}),a)})))()},onLookPrizeTap:function(e){var t=e.target.dataset,a=void 0===t?{}:t,n=this.data.myPrizeList,r=void 0===n?[]:n,o=a.id,i=void 0===o?0:o,s=r.find((function(e){return e.id===i}))||{},c=s.category,u=void 0===c?0:c;1!==u&&(2!==u?this.setData({showMask:!0,drawerData:s}):wx.navigateToMiniProgram({appId:"wx65cc950f42e8fff1",path:"/modules/me/pages/coupons/coupons"}))},onDrawerTap:function(){this.setData({showMask:!1})},onExchangeTo:function(){wx.navigateBack()},copyCard:function(e){var t=e.currentTarget.dataset.copy,a=void 0===t?"":t;wx.setClipboardData({data:a})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onLookPrizeTap",type:"catch:tap"},{name:"onExchangeTo",type:"catch:tap"},{name:"copyCard",type:"catch:tap"},{name:"onDrawerTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/myprize/myprize.js'});require("modules/marketing/wecartask/pages/myprize/myprize.js");$gwx7_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_7 || [];
function gz$gwx7_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
Z([3,'task-content'])
Z([[6],[[7],[3,'nowTaskList']],[3,'length']])
Z([[7],[3,'nowTaskList']])
Z([3,'index'])
Z(z[7])
Z([[7],[3,'showNoGold']])
Z([3,'stopTouchMove'])
Z([3,'mask-box'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_7=true;
var x=['./modules/marketing/wecartask/pages/mytask/mytask.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_7_1()
var x1E=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,x1E)
var o2E=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,7,e,s,gg)){f3E.wxVkey=1
}
var c4E=_n('view')
_rz(z,c4E,'class',8,e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,9,e,s,gg)){h5E.wxVkey=1
var o6E=_v()
_(h5E,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_v()
_(a0E,eBF)
if(_oz(z,12,l9E,o8E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
return a0E
}
o6E.wxXCkey=2
_2z(z,10,c7E,e,s,gg,o6E,'item','index','index')
}
else{h5E.wxVkey=2
}
h5E.wxXCkey=1
_(o2E,c4E)
f3E.wxXCkey=1
_(r,o2E)
var oZE=_v()
_(r,oZE)
if(_oz(z,13,e,s,gg)){oZE.wxVkey=1
var bCF=_mz(z,'view',['catch:touchmove',14,'class',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,16,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
_(oZE,bCF)
}
oZE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/mytask/mytask.wxml'] = [$gwx7_XC_7, './modules/marketing/wecartask/pages/mytask/mytask.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/mytask/mytask.wxml'] = $gwx7_XC_7( './modules/marketing/wecartask/pages/mytask/mytask.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/mytask/mytask";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/mytask/mytask.js";define("modules/marketing/wecartask/pages/mytask/mytask.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),e=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}Page({data:{taskTab:[{title:"全部任务",key:"all"},{title:"进行中",key:"doing"},{title:"已完成",key:"done"},{title:"未完成",key:"fail"}],versions:"",navFixedHeight:0,scrollTop:0,showNoGold:!1,nowTab:"all",nowTaskList:[],myTaskList:{}},onloadOptions:{},onLoad:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=t},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),t.next=3,e.getWecarTaskConfig();case 3:return t.next=5,e.getMyTaskList();case 5:wx.hideLoading();case 6:case"end":return t.stop()}}),a)})))()},getWecarTaskConfig:function(){var n=this;return a(t.default.mark((function a(){var o,r,s,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.default.getWecarTaskConfig();case 3:o=t.sent,r=o.versions,s=void 0===r?"1.0":r,i=o.channelStyle,c=void 0===i?"":i,n.setData({versions:s,channelStyle:c}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(0);case 13:case"end":return t.stop()}}),a,null,[[0,11]])})))()},navBarAttached:function(t){var a=t.detail,e=a.statusBarHeight,n=void 0===e?0:e,o=a.navBarHeight,r=n+(void 0===o?0:o);this.setData({navFixedHeight:r})},onPageScroll:function(t){this.setData({scrollTop:t.scrollTop})},stopTouchMove:function(){return!1},onNoGoldTap:function(){var t=this.data.showNoGold;t||e.default.report({27:"K113",30:this.onloadOptions.from}),this.setData({showNoGold:!t})},getMyTaskList:function(){var n=this;return a(t.default.mark((function a(){var o,r,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.data.nowTab,t.next=3,e.default.getMyTaskList();case 3:r=t.sent,s=r[o],n.setData({myTaskList:r,nowTaskList:s});case 6:case"end":return t.stop()}}),a)})))()},onTaskTabTap:function(t){var a=t.currentTarget.dataset.tab,e=void 0===a?"all":a,n=this.data.myTaskList,o=(void 0===n?{}:n)[e];this.setData({nowTaskList:o,nowTab:e})},onTaskTap:function(){wx.navigateBack()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onNoGoldTap",type:"catch:tap"},{name:"onTaskTabTap",type:"catch:tap"},{name:"onTaskTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/mytask/mytask.js'});require("modules/marketing/wecartask/pages/mytask/mytask.js");$gwx7_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_8 || [];
function gz$gwx7_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
Z([3,'bindAnimationFinish'])
Z([3,'onSwiperChange'])
Z([3,'rank-warp'])
Z([[7],[3,'current']])
Z([3,'36rpx'])
Z(z[12])
Z([[7],[3,'rankList']])
Z([3,'index'])
Z([3,'rank-item'])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[7],[3,'shareImg']])
Z([3,'stopTouchMove'])
Z([3,'closeShareRank'])
Z([3,'mask-box'])
Z(z[7])
Z([[7],[3,'showTop10']])
Z(z[21])
Z([3,'shareRank'])
Z(z[23])
Z([3,'top10-img'])
Z([[2,'||'],[[2,'!'],[[6],[[6],[[7],[3,'top10Data']],[3,'myselfRank']],[3,'rank']]],[[2,'>'],[[6],[[6],[[7],[3,'top10Data']],[3,'myselfRank']],[3,'rank']],[1,10]]])
Z(z[7])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_8=true;
var x=['./modules/marketing/wecartask/pages/ranking/ranking.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_8_1()
var cHF=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,cHF)
var hIF=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,7,e,s,gg)){oJF.wxVkey=1
}
var oLF=_mz(z,'swiper',['bindanimationfinish',8,'bindchange',1,'class',2,'current',3,'nextMargin',4,'previousMargin',5],[],e,s,gg)
var lMF=_v()
_(oLF,lMF)
var aNF=function(ePF,tOF,bQF,gg){
var xSF=_n('swiper-item')
_rz(z,xSF,'class',16,ePF,tOF,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,17,ePF,tOF,gg)){oTF.wxVkey=1
}
var fUF=_v()
_(xSF,fUF)
if(_oz(z,18,ePF,tOF,gg)){fUF.wxVkey=1
}
oTF.wxXCkey=1
fUF.wxXCkey=1
_(bQF,xSF)
return bQF
}
lMF.wxXCkey=2
_2z(z,14,aNF,e,s,gg,lMF,'item','index','index')
_(hIF,oLF)
var cKF=_v()
_(hIF,cKF)
if(_oz(z,19,e,s,gg)){cKF.wxVkey=1
}
oJF.wxXCkey=1
cKF.wxXCkey=1
_(r,hIF)
var oFF=_v()
_(r,oFF)
if(_oz(z,20,e,s,gg)){oFF.wxVkey=1
var cVF=_mz(z,'view',['catch:touchmove',21,'catchtap',1,'class',2],[],e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,24,e,s,gg)){hWF.wxVkey=1
}
hWF.wxXCkey=1
_(oFF,cVF)
}
var fGF=_v()
_(r,fGF)
if(_oz(z,25,e,s,gg)){fGF.wxVkey=1
var oXF=_mz(z,'view',['catch:touchmove',26,'catchtap',1,'class',2],[],e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'class',29,e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,30,e,s,gg)){oZF.wxVkey=1
var l1F=_v()
_(oZF,l1F)
if(_oz(z,31,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
}
else{oZF.wxVkey=2
var a2F=_v()
_(oZF,a2F)
if(_oz(z,32,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
}
oZF.wxXCkey=1
_(oXF,cYF)
_(fGF,oXF)
}
oFF.wxXCkey=1
fGF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/ranking/ranking.wxml'] = [$gwx7_XC_8, './modules/marketing/wecartask/pages/ranking/ranking.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/ranking/ranking.wxml'] = $gwx7_XC_8( './modules/marketing/wecartask/pages/ranking/ranking.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/ranking/ranking";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/ranking/ranking.js";define("modules/marketing/wecartask/pages/ranking/ranking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/toConsumableArray"),a=s(require("../../../../../@babel/runtime/regenerator")),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0,rankList:[],rankType:"rank",shareImg:"",top10Data:{},showTop10:!1,current:0,endTime:""},onloadOptions:{},config:{},userId:"",onLoad:function(){var e=arguments,t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:{},t.onloadOptions=r,wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage"]});case 3:case"end":return a.stop()}}),n)})))()},onShow:function(){var e=this;return n(a.default.mark((function t(){var n,r,s;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),t.next=3,e.getWecarTaskConfig();case 3:return t.next=5,Promise.all([e.getTaskV2RankList(),e.getTaskList()]);case 5:return e.showTop10Mask(),wx.hideLoading(),t.next=9,getApp({allowDefault:!0}).tms.getLoginInfo();case 9:n=t.sent,r=n.userId,s=void 0===r?"":r,e.userId=s;case 13:case"end":return t.stop()}}),t)})))()},getWecarTaskConfig:function(){var e=this;return n(a.default.mark((function t(){var n,s,i,o,c,u,h,d,l,p,f;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.getWecarTaskConfig();case 3:n=t.sent,s=n.versions,i=void 0===s?"1.0":s,o=n.shareImgData,c=void 0===o?{}:o,u=n.rank,h=void 0===u?{}:u,d=n.exclusiveList,l=void 0===d?[]:d,p=n.share,f=void 0===p?{}:p,e.config={shareImgData:c,rank:h,exclusiveList:l,share:f},e.setData({versions:i}),t.next=20;break;case 18:t.prev=18,t.t0=t.catch(0);case 20:case"end":return t.stop()}}),t,null,[[0,18]])})))()},getTaskV2RankList:function(){var s=this;return n(a.default.mark((function n(){var i,o,c,u,h,d;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=[],s.config.exclusiveList.forEach((function(e){var t=e.categoryKey,a=void 0===t?"":t;i.push(r.default.getTaskV2RankList({categoryKey:a}))})),a.next=4,Promise.all(i);case 4:if(a.t0=a.sent,a.t0){a.next=7;break}a.t0=[];case 7:o=(o=a.t0).map((function(a){var n=a.rankEntryList,r=void 0===n?[]:n,i=a.categoryKey,o=void 0===i?"":i,c=s.config.exclusiveList.find((function(e){return e.categoryKey===o}))||{},u=t(r);return r.length||(u=s.config.rank[c.type]),e(e(e({},a),c),{},{rankEntryList:u})})),c=0,u=s.onloadOptions.toRanking,h=void 0===u?"listen":u,d=o.find((function(e,t){return e.type===h&&(c=t),e.type===h}))||{},s.setData({rankList:o,top10Data:d,current:c});case 13:case"end":return a.stop()}}),n)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},stopTouchMove:function(){return!1},onWeCarIndexTap:function(){getCurrentPages().length>1?wx.navigateBack():wx.redirectTo({url:"/modules/marketing/wecartask/pages/index/index?from=wecarTaskRanking"})},previewImage:function(e){var t=e.currentTarget.dataset.img,a=void 0===t?"":t;wx.previewImage({current:a,urls:[a]})},closeShareRank:function(){this.setData({shareImg:""})},shareRank:function(e){var t=e.currentTarget.dataset.type,a=void 0===t?"":t;if(this.setData({showTop10:!1}),a){var n=this.data.showResult,s="";s=void 0!==n&&n?this.config.shareImgData[a]:this.config.shareImgData.rank;var i=this.data,o=i.rankList,c=void 0===o?[]:o,u=i.current,h=(c[void 0===u?0:u]||{}).myselfRank,d=((void 0===h?null:h)||{}).rank,l=void 0===d?0:d;r.default.report({27:"K115",31:"".concat(l)}),this.setData({shareImg:s})}},onTaskRule:function(){wx.navigateTo({url:"/modules/marketing/wecartask/pages/taskrule/taskrule?from=wecarTaskRanking"})},bindAnimationFinish:function(){var e=this,t=this.data,a=t.current,n=void 0===a?0:a,r=t.rankList,s=void 0===r?[]:r;this.setData({top10Data:s[n]},(function(){e.showTop10Mask()}))},onSwiperChange:function(e){var t=e.detail.current;this.setData({current:t})},showTop10Mask:function(){if(this.data.showResult){var e=wx.getStorageSync("showTop10Data")||null,t=this.data.top10Data.type,a=void 0===t?"":t,n=!1,r=e||{};if(e){if(r[a])return;n=!0,r[a]=!0}else(r={listen:!1,fashion:!1,baby:!1,share:!1})[a]=!0,n=!0;try{wx.setStorageSync("showTop10Data",r)}catch(e){}this.setData({showTop10:n})}},onShareAppMessage:function(){r.default.report({27:"K114"});var e=this.config.share,t=e.title,a=void 0===t?"":t,n=e.imageUrl;return{title:a,imageUrl:void 0===n?"":n,path:"/launch/launch?target=wecarTaskIndex&from=appMessage&inviteUserId=".concat(this.userId)}},getTaskList:function(){var e=this;return n(a.default.mark((function t(){var n,s,i,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaskV2List();case 2:n=t.sent,s=n.endTime,i=void 0===s?0:s,o=new Date(i+288e5).toJSON().substr(0,10),c=(new Date).getTime(),e.setData({endTime:o,showResult:c>i});case 8:case"end":return t.stop()}}),t)})))()},showResult:function(){this.setData({showTop10:!0})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"bindAnimationFinish",type:"bind:animationfinish"},{name:"onSwiperChange",type:"bind:change"},{name:"showResult",type:"catch:tap"},{name:"shareRank",type:"catch:tap"},{name:"onWeCarIndexTap",type:"catch:tap"},{name:"onTaskRule",type:"catch:tap"},{name:"closeShareRank",type:"catch:tap"},{name:"previewImage",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/ranking/ranking.js'});require("modules/marketing/wecartask/pages/ranking/ranking.js");$gwx7_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
function gz$gwx7_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([[7],[3,'versions']])
Z([[6],[[7],[3,'goodList']],[3,'length']])
Z([[7],[3,'goodList']])
Z([3,'index'])
Z([3,'exchangeGood'])
Z([3,'good-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'item']],[3,'cardKeyInfo']],[3,'describe']],[3,'label_kaishu']],[1,'height:260rpx;']])
Z([a,[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'quota']]],[1,'no-goods']],[3,' '],[[2,'&&'],[[6],[[7],[3,'item']],[3,'readyShop']],[1,'no-goods']],[3,' '],[[2,'&&'],[[6],[[7],[3,'item']],[3,'todayExchanged']],[1,'no-goods']]])
Z(z[7])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'cardKeyInfo']],[3,'describe']],[3,'label_kaishu']])
Z([[2,'&&'],[[7],[3,'versions']],[[6],[[7],[3,'item']],[3,'special']]])
Z(z[7])
Z([[7],[3,'showMask']])
Z([3,'stopTouchMove'])
Z([3,'hideMask'])
Z([3,'mask-box'])
Z([3,'showMask'])
Z([3,'drawer-container'])
Z(z[7])
Z([3,'drawer-content'])
Z([[7],[3,'drawerSuccess']])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,3]])
Z([[6],[[7],[3,'drawerData']],[3,'cardNumber']])
Z([3,'copyCard'])
Z([3,'card-right'])
Z(z[30])
Z(z[7])
Z([[6],[[7],[3,'drawerData']],[3,'cardSecret']])
Z(z[31])
Z(z[32])
Z(z[35])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,4]])
Z([[6],[[7],[3,'drawerData']],[3,'singleKeys']])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'cardNumber']])
Z(z[31])
Z(z[32])
Z(z[43])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'cardSecret']])
Z(z[31])
Z(z[32])
Z(z[48])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'drawerData']],[3,'category']],[1,6]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_9=true;
var x=['./modules/marketing/wecartask/pages/shop/shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_9_1()
var b5F=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,b5F)
var o6F=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,7,e,s,gg)){x7F.wxVkey=1
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,8,e,s,gg)){o8F.wxVkey=1
var c0F=_v()
_(o8F,c0F)
var hAG=function(cCG,oBG,oDG,gg){
var aFG=_mz(z,'view',['catchtap',11,'class',1,'data-id',2,'style',3],[],cCG,oBG,gg)
var tGG=_n('view')
_rz(z,tGG,'class',15,cCG,oBG,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,16,cCG,oBG,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(tGG,bIG)
if(_oz(z,17,cCG,oBG,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(tGG,oJG)
if(_oz(z,18,cCG,oBG,gg)){oJG.wxVkey=1
}
eHG.wxXCkey=1
bIG.wxXCkey=1
oJG.wxXCkey=1
_(aFG,tGG)
_(oDG,aFG)
return oDG
}
c0F.wxXCkey=2
_2z(z,9,hAG,e,s,gg,c0F,'item','index','index')
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,19,e,s,gg)){f9F.wxVkey=1
}
x7F.wxXCkey=1
o8F.wxXCkey=1
f9F.wxXCkey=1
_(r,o6F)
var e4F=_v()
_(r,e4F)
if(_oz(z,20,e,s,gg)){e4F.wxVkey=1
var xKG=_mz(z,'view',['catch:touchmove',21,'catchtap',1,'class',2],[],e,s,gg)
var oLG=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,26,e,s,gg)){fMG.wxVkey=1
}
var cNG=_n('view')
_rz(z,cNG,'class',27,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,28,e,s,gg)){hOG.wxVkey=1
var oPG=_v()
_(hOG,oPG)
if(_oz(z,29,e,s,gg)){oPG.wxVkey=1
var cQG=_v()
_(oPG,cQG)
if(_oz(z,30,e,s,gg)){cQG.wxVkey=1
var lSG=_mz(z,'view',['catchtap',31,'class',1,'data-copy',2],[],e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,34,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
_(cQG,lSG)
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,35,e,s,gg)){oRG.wxVkey=1
var tUG=_mz(z,'view',['catchtap',36,'class',1,'data-copy',2],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,39,e,s,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
_(oRG,tUG)
}
cQG.wxXCkey=1
oRG.wxXCkey=1
}
else if(_oz(z,40,e,s,gg)){oPG.wxVkey=2
var bWG=_v()
_(oPG,bWG)
var oXG=function(oZG,xYG,f1G,gg){
var h3G=_v()
_(f1G,h3G)
if(_oz(z,43,oZG,xYG,gg)){h3G.wxVkey=1
var c5G=_mz(z,'view',['catchtap',44,'class',1,'data-copy',2],[],oZG,xYG,gg)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,47,oZG,xYG,gg)){o6G.wxVkey=1
}
o6G.wxXCkey=1
_(h3G,c5G)
}
var o4G=_v()
_(f1G,o4G)
if(_oz(z,48,oZG,xYG,gg)){o4G.wxVkey=1
var l7G=_mz(z,'view',['catchtap',49,'class',1,'data-copy',2],[],oZG,xYG,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,52,oZG,xYG,gg)){a8G.wxVkey=1
}
a8G.wxXCkey=1
_(o4G,l7G)
}
h3G.wxXCkey=1
o4G.wxXCkey=1
return f1G
}
bWG.wxXCkey=2
_2z(z,41,oXG,e,s,gg,bWG,'item','index','index')
}
else if(_oz(z,53,e,s,gg)){oPG.wxVkey=3
}
else if(_oz(z,54,e,s,gg)){oPG.wxVkey=4
}
oPG.wxXCkey=1
}
else{hOG.wxVkey=2
}
hOG.wxXCkey=1
_(oLG,cNG)
fMG.wxXCkey=1
_(xKG,oLG)
_(e4F,xKG)
}
e4F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/shop/shop.wxml'] = [$gwx7_XC_9, './modules/marketing/wecartask/pages/shop/shop.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/shop/shop.wxml'] = $gwx7_XC_9( './modules/marketing/wecartask/pages/shop/shop.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/shop/shop";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/shop/shop.js";define("modules/marketing/wecartask/pages/shop/shop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=r(require("../../../../../@babel/runtime/regenerator")),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0,goldCoin:0,cutOffTime:"2021 6.30",goodList:[],showMask:!1,drawerSuccess:!1,drawerData:{},himaPhone:"",realData:t({},{phone:"",name:"",province:"",city:"",district:"",address:""})},onloadOptions:{},drawer:"",endTask:!1,shopConfig:{},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e,e.channelstr&&n.default.setChannel(e.channelstr)},onShow:function(){var t=this;return a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading(),e.next=3,Promise.all([t.getTaskList(),t.getGoods(),t.getWecarTaskConfig(),t.fetchAddress(),t.getTaskV2GoldBalance()]);case 3:wx.hideLoading();case 4:case"end":return e.stop()}}),a)})))()},getWecarTaskConfig:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getWecarTaskConfig();case 3:r=e.sent,o=r.versions,s=void 0===o?"":o,i=r.cutOffTime,c=void 0===i?"":i,t.shopConfig=r,t.setData({versions:s,cutOffTime:c}),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(0);case 11:case"end":return e.stop()}}),a,null,[[0,9]])})))()},navBarAttached:function(e){var a=e.detail,t=a.statusBarHeight,n=void 0===t?0:t,r=a.navBarHeight,o=n+(void 0===r?0:r);this.setData({navFixedHeight:o})},getTaskV2GoldBalance:function(){var t=this;return a(e.default.mark((function a(){var r,o,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getTaskV2GoldBalance();case 2:r=e.sent,o=r.balance,s=void 0===o?0:o,t.setData({goldCoin:s});case 6:case"end":return e.stop()}}),a)})))()},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},getGoods:function(){var r=this;return a(e.default.mark((function a(){var o,s,i,c,d,u,f,h,l,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getTaskV2Goods();case 2:o=e.sent,s=new Date,i=s.getFullYear(),c=(c=s.getMonth()+1)<10?"0".concat(c):c,d=(d=s.getDate())<10?"0".concat(d):d,u=new Date("".concat(i,"-").concat(c,"-").concat(d)).getTime(),f=u+864e5,h=r.shopConfig.readyShopIdList,l=void 0===h?[]:h,p=o.map((function(e){var a=e.name,n=void 0===a?"":a,r=e.exchangeDesc,o=void 0===r?"":r,s=e.coinCost,i=void 0===s?0:s,c=e.successDesc,d=void 0===c?"":c,h=e.cardKeyInfo,p=void 0===h?{}:h,v=e.specialTime,w=void 0===v?"":v,x=e.specialPrice,g=void 0===x?0:x,m=e.id,k=n.split("|"),T=o.split("|"),y=d.split("|"),D=(p||{}).describe,b=void 0===D?"":D,C={};try{var S=JSON.parse(b);C=t({},S)}catch(e){}var I=t(t({},p),{},{describe:C}),M="",L=i;if(g){var G=new Date(w).getTime();G===u&&(M="today",L=g),G===f&&(M="tomorrow")}var K=!!l.includes(m);return t(t({},e),{},{readyShop:K,cardKeyInfo:I,name:k,special:M,exchangeDesc:T,coinCost:L,successDesc:y})})),r.setData({goodList:p});case 14:case"end":return e.stop()}}),a)})))()},exchangeGood:function(e){var a=e.currentTarget.dataset,t=this.data,n=t.goodList,r=void 0===n?[]:n,o=t.goldCoin,s=void 0===o?0:o,i=a.id,c=void 0===i?0:i,d=this.shopConfig.readyShopIdList;if((void 0===d?[]:d).includes(c))wx.showToast({title:"该奖品即将上线，敬请期待～ ",icon:"none"});else{var u=r.find((function(e){return e.id===c}))||{},f=u.quota,h=void 0===f?0:f,l=u.coinCost,p=void 0===l?0:l,v=u.todayExchanged,w=void 0===v?0:v,x="";if(h||(x="该奖品已兑换完，换个奖品试试吧～ "),w&&(x="今天已兑换该奖品，明天再来吧～"),h&&!w)return s<p?this.endTask?void wx.showToast({title:"金币不足～ ",icon:"none"}):void wx.showModal({title:"提示",content:"金币不足 快去执行任务吧～ ",confirmText:"去做任务",success:function(e){return e.confirm&&wx.navigateBack()}}):void this.setData({showMask:!0,drawerData:u});wx.showToast({title:x,icon:"none"})}},closeMask:function(){this.setData({showMask:!1})},stopTouchMove:function(){return!1},onDrawerTap:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c,d,u,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,o=r.drawerData,s=void 0===o?{}:o,i=r.drawerSuccess,c=void 0!==i&&i,d=s.category,u=void 0===d?0:d,f=s.id,!c){e.next=6;break}return t.setData({showMask:!1,drawerSuccess:!1}),2===u&&wx.navigateToMiniProgram({appId:"wx65cc950f42e8fff1",path:"/modules/me/pages/coupons/coupons"}),e.abrupt("return");case 6:if(n.default.report({27:"K109",30:t.onloadOptions.from,31:f}),wx.showLoading(),1!==u){e.next=11;break}return e.next=11,t.exchangeCash();case 11:if(2!==u){e.next=14;break}return e.next=14,t.exchangeSp();case 14:if(3!==u){e.next=17;break}return e.next=17,t.exchangeCard();case 17:if(4!==u){e.next=20;break}return e.next=20,t.exchangeCardList();case 20:if(5!==u){e.next=23;break}return e.next=23,t.exchangeHima();case 23:if(6!==u){e.next=26;break}return e.next=26,t.exchangeReal();case 26:return e.next=28,t.getGoods();case 28:return e.next=30,t.getTaskV2GoldBalance();case 30:wx.hideLoading();case 31:case"end":return e.stop()}}),a)})))()},exchangeCash:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data.drawerData,s=(o=void 0===r?{}:r).id,i=o.redpackInfo,c=(void 0===i?{}:i).id,e.prev=3,e.next=6,n.default.exchangeCash({commodityId:s,redpackId:c});case 6:t.setData({drawerSuccess:!0}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(3),wx.showToast({title:"兑换失败",icon:"none"});case 12:case"end":return e.stop()}}),a,null,[[3,9]])})))()},exchangeSp:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data.drawerData,s=(o=void 0===r?{}:r).id,i=o.mobilitySpCouponInfo,c=(void 0===i?{}:i).id,e.prev=3,e.next=6,n.default.exchangeSp({commodityId:s,spCouponId:c});case 6:t.setData({drawerSuccess:!0}),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(3),wx.showToast({title:"兑换失败",icon:"none"});case 12:case"end":return e.stop()}}),a,null,[[3,9]])})))()},exchangeCard:function(){var r=this;return a(e.default.mark((function a(){var o,s,i,c,d,u,f,h,l,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.data.drawerData,i=(s=void 0===o?{}:o).id,c=s.cardKeyInfo,d=(void 0===c?{}:c).id,e.prev=3,e.next=6,n.default.exchangeCard({commodityId:i,cardKeyId:d});case 6:u=e.sent,f=u.cardNumber,h=void 0===f?"":f,l=u.cardSecret,p=void 0===l?"":l,r.setData({drawerSuccess:!0,drawerData:t(t({},s),{},{cardNumber:h,cardSecret:p})}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(3),wx.showToast({title:"兑换失败",icon:"none"});case 17:case"end":return e.stop()}}),a,null,[[3,14]])})))()},exchangeCardList:function(){var r=this;return a(e.default.mark((function a(){var o,s,i,c,d,u,f,h;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.data.drawerData,i=(s=void 0===o?{}:o).id,c=s.CardMultiKeyInfo,d=(void 0===c?{}:c).id,e.prev=3,e.next=6,n.default.exchangeCardList({commodityId:i,cardMultiKeyId:d});case 6:u=e.sent,f=u.singleKeys,h=void 0===f?[]:f,r.setData({drawerSuccess:!0,drawerData:t(t({},s),{},{singleKeys:h})}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(3),wx.showToast({title:"兑换失败",icon:"none"});case 15:case"end":return e.stop()}}),a,null,[[3,12]])})))()},exchangeHima:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,o=r.himaPhone,s=void 0===o?"":o,i=r.drawerData,c=(void 0===i?{}:i).id,/^[1][0-9]{10}$/.test(s)){e.next=6;break}return wx.showToast({title:"非法手机号",icon:"none"}),e.abrupt("return");case 6:return e.prev=7,e.next=10,n.default.exchangeHima({phone:s,commodityId:c});case 10:t.setData({drawerSuccess:!0}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(7),wx.showToast({title:"兑换喜马拉雅月卡失败",icon:"none"});case 16:case"end":return e.stop()}}),a,null,[[7,13]])})))()},bindinput:function(e){var a=e.detail.value;this.setData({himaPhone:a})},exchangeReal:function(){var r=this;return a(e.default.mark((function a(){var o,s,i,c,d,u,f,h;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.data,s=o.realData,i=void 0===s?{}:s,c=o.drawerData,d=void 0===c?{}:c,u=i.address,f=void 0===u?"":u,h=d.id,!(f.length>30)){e.next=6;break}return wx.showToast({title:"详细地址-限制30个中文字符",icon:"none"}),e.abrupt("return");case 6:return e.prev=6,e.next=9,n.default.exchangeReal(t(t({},i),{},{commodityId:h}));case 9:r.setData({drawerSuccess:!0}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(6),wx.showToast({title:"兑换失败",icon:"none"});case 15:case"end":return e.stop()}}),a,null,[[6,12]])})))()},copyCard:function(e){var a=e.currentTarget.dataset.copy,t=void 0===a?"":a;wx.setClipboardData({data:t})},setAddress:function(){wx.navigateTo({url:"/modules/marketing/wecartask/pages/address/address?from=wecarTaskShop"})},fetchAddress:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i,c,d,u,f,h,l,p,v,w,x,g,m;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.fetchAddress();case 2:r=e.sent,o=r.busiErr,s=r.info,i=void 0===s?[]:s,!o&&i.length&&(c=i[0],d=c.mobilePhone,u=c.name,f=void 0===u?"":u,h=c.province,l=void 0===h?"":h,p=c.city,v=void 0===p?"":p,w=c.district,x=void 0===w?"":w,g=c.deliveryAddress,m={phone:d,name:f,province:l,city:v,district:x,address:g},t.setData({realData:m}));case 7:case"end":return e.stop()}}),a)})))()},onMyPrizeTap:function(){n.default.report({27:"K111",30:this.onloadOptions.from}),wx.navigateTo({url:"/modules/marketing/wecartask/pages/myprize/myprize?from=wecarTaskShop"})},onWeCarIndexTap:function(){n.default.report({27:"K110",30:this.onloadOptions.from}),getCurrentPages().length>1?wx.navigateBack():wx.redirectTo({url:"/modules/marketing/wecartask/pages/index/index?from=wecarTaskShop"})},hideMask:function(){this.setData({showMask:!1,drawerSuccess:!1})},showMask:function(){return!1},onKaishuTap:function(e){var a=e.currentTarget.dataset,t=a.kaishu,n=void 0===t?"":t,r=a.id,o=void 0===r?"":r,s=this.data.goodList,i=(void 0===s?[]:s).find((function(e){return e.id===o}))||{};wx.navigateTo({url:"/modules/marketing/wecartask/pages/kaishu/kaishu?from=wecarTaskShop&kaishu=".concat(n,"&drawerData=").concat(JSON.stringify(i))})},getTaskList:function(){var t=this;return a(e.default.mark((function a(){var r,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getTaskV2List();case 2:r=e.sent,o=r.endTime,s=void 0===o?0:o,i=(new Date).getTime(),t.endTask=i>=s;case 7:case"end":return e.stop()}}),a)})))()},onGoldRecord:function(){wx.navigateTo({url:"/modules/marketing/wecartask/pages/goldrecord/goldrecord?from=wecarTaskIndex"})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"exchangeGood",type:"catch:tap"},{name:"onKaishuTap",type:"catch:tap"},{name:"onMyPrizeTap",type:"catch:tap"},{name:"onGoldRecord",type:"catch:tap"},{name:"onWeCarIndexTap",type:"catch:tap"},{name:"hideMask",type:"catch:tap"},{name:"showMask",type:"catch:tap"},{name:"copyCard",type:"catch:tap"},{name:"bindinput",type:"bind:input"},{name:"setAddress",type:"catch:tap"},{name:"onDrawerTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/shop/shop.js'});require("modules/marketing/wecartask/pages/shop/shop.js");$gwx7_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_10 || [];
function gz$gwx7_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[12],[[6],[[7],[3,'tools']],[3,'bgColor']],[[5],[[7],[3,'scrollTop']]]])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'每日攒币兑好礼'])
Z([3,'onReportPageTouch'])
Z([3,'warp'])
Z([a,[3,'top: -'],[[7],[3,'navFixedHeight']],[3,'px;']])
Z([[7],[3,'versions']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_10=true;
var x=['./modules/marketing/wecartask/pages/taskrule/taskrule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_10_1()
var e0G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,e0G)
var bAH=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,7,e,s,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
_(r,bAH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/marketing/wecartask/pages/taskrule/taskrule.wxml'] = [$gwx7_XC_10, './modules/marketing/wecartask/pages/taskrule/taskrule.wxml'];else __wxAppCode__['modules/marketing/wecartask/pages/taskrule/taskrule.wxml'] = $gwx7_XC_10( './modules/marketing/wecartask/pages/taskrule/taskrule.wxml' );
	;__wxRoute = "modules/marketing/wecartask/pages/taskrule/taskrule";__wxRouteBegin = true;__wxAppCurrentFile__="modules/marketing/wecartask/pages/taskrule/taskrule.js";define("modules/marketing/wecartask/pages/taskrule/taskrule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{versions:"",navFixedHeight:0,scrollTop:0},onloadOptions:{},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.onloadOptions=e},onShow:function(){var n=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getWecarTaskConfig();case 2:case"end":return e.stop()}}),t)})))()},getWecarTaskConfig:function(){var r=this;return t(e.default.mark((function t(){var a,o,i,s,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getWecarTaskConfig();case 3:a=e.sent,o=a.versions,i=void 0===o?"1.0":o,s=a.channelStyle,c=void 0===s?"":s,r.setData({versions:i,channelStyle:c}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(0);case 13:case"end":return e.stop()}}),t,null,[[0,11]])})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,r=void 0===n?0:n,a=t.navBarHeight,o=r+(void 0===a?0:a);this.setData({navFixedHeight:o})},onPageScroll:function(e){this.setData({scrollTop:e.scrollTop})},stopTouchMove:function(){return!1},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"}]});
},{isPage:true,isComponent:true,currentFile:'modules/marketing/wecartask/pages/taskrule/taskrule.js'});require("modules/marketing/wecartask/pages/taskrule/taskrule.js");