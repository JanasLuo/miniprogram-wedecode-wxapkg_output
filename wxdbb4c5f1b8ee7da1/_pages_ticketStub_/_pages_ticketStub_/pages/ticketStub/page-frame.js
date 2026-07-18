var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/ticketStub/activity.json'] = {"navigationBarTitleText":"我的纪念票","usingComponents":{"exception":"./../../components/exception/index"}};
		__wxAppCode__['pages/ticketStub/list.json'] = {"navigationBarTitleText":"我的数字纪念票夹","usingComponents":{"exception":"./../../components/exception/index"}};
		__wxAppCode__['pages/ticketStub/pay/wxpay.json'] = {"navigationBarTitleText":"支付订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/ticketStub/share.json'] = {"navigationBarTitleText":"我的纪念票","usingComponents":{}};
		__wxAppCode__['pages/ticketStub/slide.json'] = {"navigationBarTitleText":"我的数字纪念票夹","disableScroll":true,"usingComponents":{"exception":"./../../components/exception/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/ticketStub/activity.wxml"]=["./footer.wxml","./pages/ticketStub/template/_modal.wxml","./pages/ticketStub/template/_movie-card.wxml",];__WXML_DEP__["./pages/ticketStub/list.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/pay/wxpay.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/share.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/ticketStub/slide.wxml"]=["./footer.wxml","./pages/ticketStub/template/_blind-box.wxml","./pages/ticketStub/template/_custom.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49 || [];
function gz$gwx49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_1)return __WXML_GLOBAL__.ops_cached.$gwx49_1
__WXML_GLOBAL__.ops_cached.$gwx49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'blindBox'])
Z([3,'noop'])
Z([3,'blind-box-mask'])
Z([a,[3,'blind-box-modal '],[[2,'?:'],[[7],[3,'hideShowBlindBoxModal']],[1,'hide-blind-box-modal'],[1,'']]])
Z([a,[3,'background-color: '],[[7],[3,'blindBoxBgColor']],[3,'; background-image: url('],[[7],[3,'blindBoxHeadImage']],[3,'); pointer-events: '],[[2,'?:'],[[7],[3,'isShowBlindBoxRule']],[1,'none'],[1,'auto']]])
Z([3,'blind-box-header'])
Z([3,'closeBlindBoxModal'])
Z([3,'close-img'])
Z([3,'https://p0.pipi.cn/mediaplus/fe_rock_web/0fa334526e38d33e79a2198ec8fe8931160fa.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'title-img'])
Z([3,'heightFix'])
Z([[7],[3,'blindBoxTitleImage']])
Z([3,'blind-box-container'])
Z([a,[3,'blind-box-inner '],[[2,'?:'],[[7],[3,'blindBoxAnimation']],[1,'blind-box-animation'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'randomNumber1to3']],[1,'blind-box-random'],[1,'']]])
Z([a,[3,'background-image: url('],[[7],[3,'blindBoxBgImage']],[3,')']])
Z([[4],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]]])
Z([3,'*this'])
Z([a,[3,'blind-box-img '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'blindBoxAnimation']]],[[7],[3,'randomNumber1to3']]],[[2,'==='],[[7],[3,'randomNumber1to3']],[[7],[3,'item']]]],[1,'blind-box-img-selected'],[1,'']]])
Z([3,'widthFix'])
Z([[7],[3,'blindBoxImage']])
Z([3,'mask-bg'])
Z([a,z[14][1],[[7],[3,'blindBoxMaskImage']],z[14][3]])
Z([[7],[3,'blindBoxSelectedId']])
Z([3,'blind-box-title-wrapper'])
Z([a,[3,'background-image: linear-gradient(180deg, '],[[7],[3,'blindBoxSelectedTopColor']],[3,' 0%, '],[[7],[3,'blindBoxSelectedBottomColor']],[3,' 45%)']])
Z([3,'blind-box-title'])
Z([a,[3,'color: '],[[7],[3,'blindBoxSelectedColor']]])
Z([a,[3,'#'],[[7],[3,'blindBoxSelectedId']],[3,'#']])
Z([3,'blind-box-content'])
Z([a,[3,'background-image: linear-gradient(179deg, '],z[4][2],[3,'00 0%, '],z[4][2],[3,' 180rpx)']])
Z([3,'blind-box-list'])
Z([[7],[3,'wordToStyleIdList']])
Z(z[16])
Z([3,'blind-box-item-wrapper'])
Z([3,'handleSelectBlindBox'])
Z([3,'blind-box-item'])
Z([[7],[3,'item']])
Z([a,z[14][1],[[2,'?:'],[[2,'==='],[[7],[3,'blindBoxSelectedId']],[[7],[3,'item']]],[[7],[3,'blindBoxSelectedTextBgImage']],[[7],[3,'blindBoxUnselectedTextBgImage']]],z[14][3]])
Z([3,'blind-box-item-text'])
Z([a,z[26][1],[[7],[3,'blindBoxTextColor']],[3,'; opacity: '],[[2,'?:'],[[2,'==='],[[7],[3,'blindBoxSelectedId']],[[7],[3,'item']]],[1,0.5],[1,1]]])
Z([a,[[7],[3,'item']]])
Z([3,'selectOpenCard'])
Z([3,'blind-box-btn'])
Z([3,'b_movie_2vypemu7_mc'])
Z(z[18])
Z([[2,'?:'],[[7],[3,'blindBoxSelectedId']],[[7],[3,'blindBoxSelectedBtnImage']],[[7],[3,'blindBoxUnselectedBtnImage']]])
Z([[7],[3,'hasBlindBoxRule']])
Z([3,'switchBlindBoxRule'])
Z([3,'blind-box-rule'])
Z([3,'b_movie_fgu3xx2f_mc'])
Z([3,'玩法说明'])
Z([[7],[3,'isShowBlindBoxRule']])
Z([3,'blind-box-mask blind-box-rule-mask'])
Z([3,'blind-box-rule-modal'])
Z([3,'blind-box-rule-title'])
Z([a,[[7],[3,'blindBoxRuleTitle']]])
Z([3,'blind-box-rule-content'])
Z([a,[[7],[3,'blindBoxRuleContent']]])
Z(z[47])
Z([3,'rule-modal-close-img'])
Z([3,'https://p0.pipi.cn/mediaplus/fe_rock_web/0fa3345277e8d38457d8180f620cb5de8ec7b.png?imageMogr2/thumbnail/2500x2500%3E'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_1);return __WXML_GLOBAL__.ops_cached.$gwx49_1
}
function gz$gwx49_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_2)return __WXML_GLOBAL__.ops_cached.$gwx49_2
__WXML_GLOBAL__.ops_cached.$gwx49_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'customModal'])
Z([3,'doNothing'])
Z([3,'custom-modal'])
Z([3,'custom-pop-container full-background-image'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'customTicketConfig']],[3,'customTypeDialogBgImage']],[3,')']])
Z([3,'showNickCustomModal'])
Z([3,'custom-btn full-background-image'])
Z([a,z[4][1],[[6],[[7],[3,'customTicketConfig']],[3,'customTextBtnImage']],z[4][3]])
Z([3,'closeCustomModal'])
Z([3,'close-btn'])
Z([3,'https://obj.pipi.cn/festatic/common/image/c2c083104560a527a2b5b2f6449f1dd7.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'customLabelModal'])
Z(z[1])
Z(z[2])
Z([3,'custom-label-pop-container'])
Z([3,'label-img full-background-image'])
Z([a,z[4][1],[[6],[[7],[3,'customTicketConfig']],[3,'customTagDialogBgImage']],z[4][3]])
Z([3,'label-title'])
Z([3,'恭喜你获得特殊标记'])
Z([3,'label-content'])
Z([3,'“'])
Z([3,'label-content-name'])
Z([a,[[6],[[7],[3,'customTicketConfig']],[3,'tagText']]])
Z([3,'”'])
Z([3,'showCustomLabel'])
Z(z[6])
Z([a,z[4][1],[[6],[[7],[3,'customTicketConfig']],[3,'customTagSubmitImage']],z[4][3]])
Z([3,'hideCustomLabel'])
Z(z[6])
Z([a,z[4][1],[[6],[[7],[3,'customTicketConfig']],[3,'customTagCancelImage']],z[4][3]])
Z(z[27])
Z(z[9])
Z(z[10])
Z([3,'customNickModal'])
Z(z[1])
Z(z[2])
Z([3,'custom-nick-pop-container full-background-image'])
Z([a,z[4][1],[[6],[[7],[3,'customTicketConfig']],[3,'customTextDialogBgImage']],z[4][3]])
Z([3,'nick'])
Z([3,'nick-content'])
Z([3,'nick-content-label'])
Z([3,'你的昵称'])
Z([3,'userNicknameChange'])
Z([3,'nick-content-input'])
Z([3,'true'])
Z([3,'#F03D37'])
Z(z[44])
Z([3,'请输入你的昵称'])
Z([3,'nick-placeholder'])
Z([3,'color: #666;font-size:24rpx;font-weight: 500;'])
Z([a,[3,'border-color: '],[[2,'?:'],[[2,'&&'],[[7],[3,'userNickname']],[[2,'>'],[[6],[[7],[3,'userNickname']],[3,'length']],[1,8]]],[1,'#F03D37'],[1,'']]])
Z([[7],[3,'userNickname']])
Z([3,'nick-content-tag'])
Z([3,'\x26'])
Z(z[39])
Z(z[40])
Z([3,'Ta的昵称'])
Z([3,'companionNicknameFocus'])
Z([3,'companionNicknameChange'])
Z(z[43])
Z(z[44])
Z(z[45])
Z([1,true])
Z(z[44])
Z([3,'请输入Ta的昵称'])
Z(z[48])
Z(z[49])
Z([a,z[50][1],[[2,'?:'],[[2,'&&'],[[7],[3,'companionNickname']],[[2,'>'],[[6],[[7],[3,'companionNickname']],[3,'length']],[1,8]]],[1,'#F03D37'],[1,'']]])
Z([[7],[3,'companionNickname']])
Z(z[52])
Z([3,'专属'])
Z([3,'backToCustomModal'])
Z([3,'back-btn'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4d073d50295ff3ae5df3e07fd49a1c0a.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'confirmNickBtn'])
Z([3,'confirm-btn'])
Z([3,'确认'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_2);return __WXML_GLOBAL__.ops_cached.$gwx49_2
}
function gz$gwx49_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_3)return __WXML_GLOBAL__.ops_cached.$gwx49_3
__WXML_GLOBAL__.ops_cached.$gwx49_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal'])
Z([[7],[3,'visible']])
Z([3,'doNothing'])
Z([3,'my-modal'])
Z([3,'my-modal-container'])
Z([3,'modal-img'])
Z([3,'widthFix'])
Z([[7],[3,'modalImg']])
Z([3,'onTapNavi'])
Z([a,[3,'modal-btn scroll-view-stats '],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]],[1,'no-ticket'],[1,'']]])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]],[[2,'+'],[1,'/pages/cinemasub/movie?movieId\x3d'],[[7],[3,'movieId']]],[1,'/pages/movie/index']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]],[[2,'?:'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[1,'b_movie_btxvszh3_mc'],[1,'b_movie_oct7c1se_mc']],[1,'']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]],[1,true],[1,false]])
Z([[2,'||'],[[2,'==='],[[7],[3,'modalType']],[1,'no-ticket']],[[2,'==='],[[7],[3,'modalType']],[1,'no-sp-ticket']]])
Z([3,'closeModal'])
Z([3,'close-btn'])
Z([3,'close-btn-img'])
Z([3,'https://obj.pipi.cn/festatic/common/image/eab6b4b93ae911561c711f5f9bdd82b8.png'])
Z([3,'errModal'])
Z([[7],[3,'visibleErr']])
Z(z[14])
Z(z[3])
Z(z[4])
Z([3,'err-modal-img'])
Z(z[6])
Z(z[7])
Z([3,'create'])
Z([3,'err-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_3);return __WXML_GLOBAL__.ops_cached.$gwx49_3
}
function gz$gwx49_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_4)return __WXML_GLOBAL__.ops_cached.$gwx49_4
__WXML_GLOBAL__.ops_cached.$gwx49_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movieCard'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'movie-card'])
Z([[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'onTapNavi'],[1,'doNothing']])
Z([3,'movie-container'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'movie']],[3,'id']],[3,'\x26preImg\x3d'],z[1],[3,'\x26preName\x3d'],[[6],[[7],[3,'movie']],[3,'nm']]])
Z([3,'movie-image'])
Z([3,'aspectFill'])
Z(z[1])
Z([a,[3,'movie-info '],[[2,'?:'],[[7],[3,'isTips']],[1,'tips-black'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'movie']],[3,'nm']],[[6],[[7],[3,'movie']],[3,'enm']]],[[6],[[7],[3,'movie']],[3,'img']]])
Z([3,'name ellipsis'])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'nm']]],[[6],[[7],[3,'movie']],[3,'nm']],[[7],[3,'preName']]]])
Z([3,'category ellipsis'])
Z([a,[[6],[[7],[3,'movie']],[3,'cat']]])
Z([3,'pub-desc ellipsis'])
Z([a,[[6],[[7],[3,'movie']],[3,'pubDesc']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'ORDER']]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'SALE']]]])
Z([3,'onTapNavi'])
Z([a,[3,'movie-btn '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'ORDER']]],[1,'btn-presell'],[1,'btn-buy']]])
Z([[9],[[8],'bid',[1,'b_movie_b6mlmr1g_mc']],[[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]]])
Z([a,[3,'/pages/cinemasub/movie?movieId\x3d'],z[5][2]])
Z([3,'b_movie_b6mlmr1g_mc'])
Z([[8],'movie_id',[[6],[[7],[3,'movie']],[3,'id']]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showst']],[[6],[[7],[3,'SHOW_ST']],[3,'ORDER']]],[1,'预售'],[1,'购票']]])
Z([3,'wishTap'])
Z([a,z[19][1],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]],[1,'btn-wish'],[1,'btn-wished']]])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]])
Z([3,'btn-wish-icon'])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]],[1,'btn-wish-text'],[1,'btn-wished-text']])
Z([a,[[2,'?:'],[[2,'!'],[[6],[[7],[3,'movie']],[3,'wishst']]],[1,'想看'],[1,'已想看']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_4);return __WXML_GLOBAL__.ops_cached.$gwx49_4
}
__WXML_GLOBAL__.ops_set.$gwx49=z;
__WXML_GLOBAL__.ops_init.$gwx49=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/ticketStub/template/_blind-box.wxml','./pages/ticketStub/template/_custom.wxml','./pages/ticketStub/template/_modal.wxml','./pages/ticketStub/template/_movie-card.wxml'];d_[x[0]]={}
d_[x[0]]["blindBox"]=function(e,s,r,gg){
var z=gz$gwx49_1()
var b=x[0]+':blindBox'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_blind-box.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'catchtap',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
_(oB,oD)
var fE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var oH=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(hG,oH)
var cI=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(hG,cI)
var oJ=_n('view')
_rz(z,oJ,'class',12,e,s,gg)
var aL=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'image',['class',17,'mode',1,'src',2],[],oP,bO,gg)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,15,eN,e,s,gg,tM,'item','index','*this')
_(oJ,aL)
var cT=_mz(z,'view',['class',20,'style',1],[],e,s,gg)
_(oJ,cT)
var lK=_v()
_(oJ,lK)
if(_oz(z,22,e,s,gg)){lK.wxVkey=1
var hU=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var oV=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var cW=_oz(z,27,e,s,gg)
_(oV,cW)
_(hU,oV)
_(lK,hU)
}
lK.wxXCkey=1
_(hG,oJ)
_(fE,hG)
var oX=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var lY=_n('scroll-view')
lY.attr['scrollY']=true
var aZ=_n('view')
_rz(z,aZ,'class',30,e,s,gg)
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_n('view')
_rz(z,f7,'class',33,o4,b3,gg)
var c8=_mz(z,'view',['bindtap',34,'class',1,'data-blind_box_id',2,'style',3],[],o4,b3,gg)
var h9=_mz(z,'text',['class',38,'style',1],[],o4,b3,gg)
var o0=_oz(z,40,o4,b3,gg)
_(h9,o0)
_(c8,h9)
_(f7,c8)
_(x5,f7)
return x5
}
t1.wxXCkey=2
_2z(z,31,e2,e,s,gg,t1,'item','index','*this')
_(lY,aZ)
_(oX,lY)
var cAB=_mz(z,'image',['bindtap',41,'class',1,'data-val_bid',2,'mode',3,'src',4],[],e,s,gg)
_(oX,cAB)
_(fE,oX)
var cF=_v()
_(fE,cF)
if(_oz(z,46,e,s,gg)){cF.wxVkey=1
var oBB=_mz(z,'view',['bindtap',47,'class',1,'data-val_bid',2],[],e,s,gg)
var lCB=_oz(z,50,e,s,gg)
_(oBB,lCB)
_(cF,oBB)
}
cF.wxXCkey=1
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,51,e,s,gg)){xC.wxVkey=1
var aDB=_n('view')
var tEB=_n('view')
_rz(z,tEB,'class',52,e,s,gg)
_(aDB,tEB)
var eFB=_n('view')
_rz(z,eFB,'class',53,e,s,gg)
var bGB=_n('view')
_rz(z,bGB,'class',54,e,s,gg)
var oHB=_oz(z,55,e,s,gg)
_(bGB,oHB)
_(eFB,bGB)
var xIB=_n('view')
_rz(z,xIB,'class',56,e,s,gg)
var oJB=_oz(z,57,e,s,gg)
_(xIB,oJB)
_(eFB,xIB)
var fKB=_mz(z,'image',['catchtap',58,'class',1,'src',2],[],e,s,gg)
_(eFB,fKB)
_(aDB,eFB)
_(xC,aDB)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["customModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var xC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oD=_mz(z,'view',['catchtap',5,'class',1,'style',2],[],e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_mz(z,'image',['catchtap',8,'class',1,'src',2],[],e,s,gg)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customLabelModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customLabelModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',14,e,s,gg)
var oD=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',17,e,s,gg)
var cF=_oz(z,18,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',19,e,s,gg)
var oH=_oz(z,20,e,s,gg)
_(hG,oH)
var cI=_n('text')
_rz(z,cI,'class',21,e,s,gg)
var oJ=_oz(z,22,e,s,gg)
_(cI,oJ)
_(hG,cI)
var lK=_oz(z,23,e,s,gg)
_(hG,lK)
_(oD,hG)
_(xC,oD)
var aL=_mz(z,'view',['catchtap',24,'class',1,'style',2],[],e,s,gg)
_(xC,aL)
var tM=_mz(z,'view',['catchtap',27,'class',1,'style',2],[],e,s,gg)
_(xC,tM)
_(oB,xC)
var eN=_mz(z,'image',['catchtap',30,'class',1,'src',2],[],e,s,gg)
_(oB,eN)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customNickModal"]=function(e,s,r,gg){
var z=gz$gwx49_2()
var b=x[1]+':customNickModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_custom.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',34,'class',1],[],e,s,gg)
var xC=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',38,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',39,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',40,e,s,gg)
var hG=_oz(z,41,e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_mz(z,'input',['required',-1,'bindinput',42,'class',1,'confirmHold',2,'cursorColor',3,'holdKeyboard',4,'placeholder',5,'placeholderClass',6,'placeholderStyle',7,'style',8,'value',9],[],e,s,gg)
_(fE,oH)
_(oD,fE)
var cI=_n('view')
_rz(z,cI,'class',52,e,s,gg)
var oJ=_oz(z,53,e,s,gg)
_(cI,oJ)
_(oD,cI)
var lK=_n('view')
_rz(z,lK,'class',54,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',55,e,s,gg)
var tM=_oz(z,56,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_mz(z,'input',['required',-1,'bindfocus',57,'bindinput',1,'class',2,'confirmHold',3,'cursorColor',4,'focus',5,'holdKeyboard',6,'placeholder',7,'placeholderClass',8,'placeholderStyle',9,'style',10,'value',11],[],e,s,gg)
_(lK,eN)
_(oD,lK)
var bO=_n('view')
_rz(z,bO,'class',69,e,s,gg)
var oP=_oz(z,70,e,s,gg)
_(bO,oP)
_(oD,bO)
_(xC,oD)
_(oB,xC)
var xQ=_mz(z,'image',['catchtap',71,'class',1,'src',2],[],e,s,gg)
_(oB,xQ)
var oR=_mz(z,'view',['catchtap',74,'class',1],[],e,s,gg)
var fS=_oz(z,76,e,s,gg)
_(oR,fS)
_(oB,oR)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx49_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["modal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['catchtap',2,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var cF=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(oD,cF)
var hG=_mz(z,'view',['catchtap',8,'class',1,'data-url',2,'data-val_bid',3,'needCity',4],[],e,s,gg)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
var oH=_mz(z,'view',['catchtap',14,'class',1],[],e,s,gg)
var cI=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(oH,cI)
_(fE,oH)
}
fE.wxXCkey=1
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["errModal"]=function(e,s,r,gg){
var z=gz$gwx49_3()
var b=x[2]+':errModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_modal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,19,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'div',['catchtap',20,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',22,e,s,gg)
var fE=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(oD,fE)
var cF=_mz(z,'view',['catchtap',26,'class',1],[],e,s,gg)
_(oD,cF)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx49_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["movieCard"]=function(e,s,r,gg){
var z=gz$gwx49_4()
var b=x[3]+':movieCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketStub/template/_movie-card.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'view',['catchtap',3,'class',1,'data-url',2],[],e,s,gg)
var cF=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(oD,cF)
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_oz(z,12,e,s,gg)
_(cI,oJ)
_(oH,cI)
var lK=_n('view')
_rz(z,lK,'class',13,e,s,gg)
var aL=_oz(z,14,e,s,gg)
_(lK,aL)
_(oH,lK)
var tM=_n('view')
_rz(z,tM,'class',15,e,s,gg)
var eN=_oz(z,16,e,s,gg)
_(tM,eN)
_(oH,tM)
}
oH.wxXCkey=1
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,17,e,s,gg)){fE.wxVkey=1
var bO=_mz(z,'view',['catchtap',18,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var oP=_oz(z,24,e,s,gg)
_(bO,oP)
_(fE,bO)
}
else{fE.wxVkey=2
var xQ=_mz(z,'view',['catchtap',25,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,27,e,s,gg)){oR.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',28,e,s,gg)
_(oR,fS)
}
var cT=_n('view')
_rz(z,cT,'class',29,e,s,gg)
var hU=_oz(z,30,e,s,gg)
_(cT,hU)
_(xQ,cT)
oR.wxXCkey=1
_(fE,xQ)
}
fE.wxXCkey=1
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx49_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = [$gwx49, './pages/ticketStub/template/_blind-box.wxml'];else __wxAppCode__['pages/ticketStub/template/_blind-box.wxml'] = $gwx49( './pages/ticketStub/template/_blind-box.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = [$gwx49, './pages/ticketStub/template/_custom.wxml'];else __wxAppCode__['pages/ticketStub/template/_custom.wxml'] = $gwx49( './pages/ticketStub/template/_custom.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = [$gwx49, './pages/ticketStub/template/_modal.wxml'];else __wxAppCode__['pages/ticketStub/template/_modal.wxml'] = $gwx49( './pages/ticketStub/template/_modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = [$gwx49, './pages/ticketStub/template/_movie-card.wxml'];else __wxAppCode__['pages/ticketStub/template/_movie-card.wxml'] = $gwx49( './pages/ticketStub/template/_movie-card.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/ticketStub/template/_blind-box.wxss'))__COMMON_STYLESHEETS__['./pages/ticketStub/template/_blind-box.wxss']=[".",[1],"blind-box-mask{background-color:rgba(0,0,0,.5);height:100vh;left:0;pointer-events:none;position:fixed;top:0;width:100%;z-index:100}\n.",[1],"blind-box-modal{-webkit-animation:slide-up .5s forwards;animation:slide-up .5s forwards;background-repeat:no-repeat;background-size:100%;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;left:0;opacity:0;overflow:hidden;position:fixed;-webkit-transform:translateY(100%);transform:translateY(100%);width:100%;z-index:101}\n.",[1],"blind-box-modal .",[1],"blind-box-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,640],";position:relative;width:100%}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"close-img{height:",[0,30],";padding:",[0,12],";position:absolute;right:",[0,12],";top:",[0,16],";width:",[0,30],"}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"title-img{height:",[0,140],"}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,500],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,720],"}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container .",[1],"blind-box-inner{-webkit-align-items:flex-end;align-items:flex-end;background-repeat:no-repeat;background-size:100% 100%;box-sizing:border-box;display:-webkit-flex;display:flex;height:calc(100% - ",[0,80],");-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,12],";width:calc(100% - ",[0,96],")}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container .",[1],"blind-box-inner .",[1],"blind-box-img{margin:0 ",[0,8],";position:relative;width:",[0,180],"}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container .",[1],"mask-bg{background-repeat:no-repeat;background-size:100% 100%;height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container .",[1],"blind-box-title-wrapper{border-radius:0 0 ",[0,30]," ",[0,30],";box-shadow:0 0 ",[0,26]," ",[0,2]," rgba(0,0,0,.06);box-sizing:border-box;left:50%;min-width:",[0,280],";padding:",[0,12]," ",[0,24],";position:absolute;top:",[0,34],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-container .",[1],"blind-box-title-wrapper .",[1],"blind-box-title{font-family:PingFangSC-Medium;font-size:",[0,26],";height:",[0,36],";letter-spacing:0;line-height:",[0,36],";max-width:",[0,520],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-animation .",[1],"blind-box-img:nth-of-type(1){-webkit-animation:blind-box-1 .9s ease-in-out 50ms forwards;animation:blind-box-1 .9s ease-in-out 50ms forwards}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-animation .",[1],"blind-box-img:nth-of-type(2){-webkit-animation:blind-box-2 .9s ease-in-out 50ms forwards;animation:blind-box-2 .9s ease-in-out 50ms forwards}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-animation .",[1],"blind-box-img:nth-of-type(3){-webkit-animation:blind-box-3 .9s ease-in-out 50ms forwards;animation:blind-box-3 .9s ease-in-out 50ms forwards}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-random .",[1],"blind-box-img{opacity:.5}\n.",[1],"blind-box-modal .",[1],"blind-box-header .",[1],"blind-box-random .",[1],"blind-box-img-selected{-webkit-animation:blind-box-selected .4s ease-in-out forwards;animation:blind-box-selected .4s ease-in-out forwards;-webkit-transform-origin:center;transform-origin:center}\n.",[1],"blind-box-modal .",[1],"blind-box-content{padding-top:",[0,40],"}\n.",[1],"blind-box-modal .",[1],"blind-box-content .",[1],"blind-box-list{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;max-height:calc(min(100vh - ",[0,900],",",[0,396],"));padding:0 ",[0,32],"}\n.",[1],"blind-box-modal .",[1],"blind-box-content .",[1],"blind-box-list .",[1],"blind-box-item-wrapper{display:-webkit-flex;display:flex;-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:center;justify-content:center;margin:0 ",[0,8],";width:",[0,212],"}\n.",[1],"blind-box-modal .",[1],"blind-box-content .",[1],"blind-box-list .",[1],"blind-box-item{-webkit-align-items:center;align-items:center;background-repeat:no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,94],";-webkit-justify-content:center;justify-content:center;letter-spacing:0;line-height:",[0,28],";margin-bottom:",[0,18],";padding:0 ",[0,26],";text-align:center;width:",[0,211],"}\n.",[1],"blind-box-modal .",[1],"blind-box-content .",[1],"blind-box-list .",[1],"blind-box-item-text{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"blind-box-modal .",[1],"blind-box-content .",[1],"blind-box-btn{display:block;width:100%}\n.",[1],"blind-box-modal .",[1],"blind-box-rule{background-color:rgba(0,0,0,.25);border-radius:",[0,20]," 0 0 ",[0,20],";box-sizing:border-box;color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,144],";letter-spacing:0;line-height:",[0,28],";padding:",[0,16],";position:absolute;right:0;text-align:center;top:",[0,88],";width:",[0,60],";z-index:120}\n.",[1],"hide-blind-box-modal{-webkit-animation:slide-down .5s forwards;animation:slide-down .5s forwards;opacity:1}\n.",[1],"blind-box-rule-mask{z-index:200}\n.",[1],"blind-box-rule-modal{background-color:#fff;border-radius:",[0,40],";box-sizing:border-box;color:rgba(51,51,51,.9);left:",[0,84],";letter-spacing:0;max-height:",[0,800],";min-height:",[0,492],";padding:",[0,40]," ",[0,32],";position:fixed;top:",[0,260],";width:calc(100vw - ",[0,168],");z-index:201}\n.",[1],"blind-box-rule-modal .",[1],"blind-box-rule-title{font-family:PingFangSC-Medium;font-size:",[0,30],";margin-bottom:",[0,16],";text-align:center}\n.",[1],"blind-box-rule-modal .",[1],"blind-box-rule-content{font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:1.5;max-height:",[0,650],";min-height:",[0,351],";overflow-y:auto;text-align:justify;white-space:pre-wrap}\n.",[1],"blind-box-rule-modal .",[1],"rule-modal-close-img{bottom:",[0,-136],";height:",[0,88],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,88],";z-index:201}\n@-webkit-keyframes slide-up{from{opacity:0;-webkit-transform:translateY(100%);transform:translateY(100%)}\nto{opacity:1;-webkit-transform:translateY(0);transform:translateY(0)}\n}@keyframes slide-up{from{opacity:0;-webkit-transform:translateY(100%);transform:translateY(100%)}\nto{opacity:1;-webkit-transform:translateY(0);transform:translateY(0)}\n}@-webkit-keyframes slide-down{from{-webkit-transform:translateY(0);transform:translateY(0)}\nto{-webkit-transform:translateY(100%);transform:translateY(100%)}\n}@keyframes slide-down{from{-webkit-transform:translateY(0);transform:translateY(0)}\nto{-webkit-transform:translateY(100%);transform:translateY(100%)}\n}@-webkit-keyframes blind-box-1{0%{opacity:1}\n17%{opacity:.5}\n34%{opacity:.5}\n50%{opacity:1}\n67%{opacity:.5}\n84%{opacity:.5}\n100%{opacity:.5}\n}@keyframes blind-box-1{0%{opacity:1}\n17%{opacity:.5}\n34%{opacity:.5}\n50%{opacity:1}\n67%{opacity:.5}\n84%{opacity:.5}\n100%{opacity:.5}\n}@-webkit-keyframes blind-box-2{0%{opacity:.5}\n17%{opacity:1}\n34%{opacity:.5}\n50%{opacity:.5}\n67%{opacity:1}\n84%{opacity:.5}\n100%{opacity:.5}\n}@keyframes blind-box-2{0%{opacity:.5}\n17%{opacity:1}\n34%{opacity:.5}\n50%{opacity:.5}\n67%{opacity:1}\n84%{opacity:.5}\n100%{opacity:.5}\n}@-webkit-keyframes blind-box-3{0%{opacity:.5}\n17%{opacity:.5}\n34%{opacity:1}\n50%{opacity:.5}\n67%{opacity:.5}\n84%{opacity:1}\n100%{opacity:.5}\n}@keyframes blind-box-3{0%{opacity:.5}\n17%{opacity:.5}\n34%{opacity:1}\n50%{opacity:.5}\n67%{opacity:.5}\n84%{opacity:1}\n100%{opacity:.5}\n}@-webkit-keyframes blind-box-selected{0%{opacity:.5;-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.25);transform:scale(1.25)}\n100%{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes blind-box-selected{0%{opacity:.5;-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.25);transform:scale(1.25)}\n100%{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/ticketStub/template/_custom.wxss'))__COMMON_STYLESHEETS__['./pages/ticketStub/template/_custom.wxss']=[".",[1],"custom-modal{background:rgba(0,0,0,.7);bottom:0;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:100}\n.",[1],"custom-modal .",[1],"full-background-image{background-position:50%;background-repeat:no-repeat;background-size:cover}\n.",[1],"custom-modal .",[1],"custom-pop-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,656],";left:50%;position:relative;top:",[0,318],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,578],"}\n.",[1],"custom-modal .",[1],"custom-pop-container .",[1],"custom-btn{height:",[0,88],";margin-top:",[0,30],";width:",[0,446],"}\n.",[1],"custom-modal .",[1],"custom-pop-container .",[1],"custom-btn:first-of-type{margin-top:",[0,446],"}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,540],";left:50%;position:relative;top:0;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,600],"}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick{-webkit-align-items:flex-end;align-items:flex-end;bottom:",[0,16],";box-sizing:border-box;color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;-webkit-justify-content:space-between;justify-content:space-between;opacity:.71;padding:0 ",[0,16],";position:absolute;width:100%}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick-content{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick-content-label{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,12],"}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick-content-input{background:hsla(0,0%,100%,.7);border:",[0,2]," solid #fff;border-radius:",[0,12],";box-sizing:border-box;caret-color:#f03d37;color:#333;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,54],";line-height:",[0,54],";padding-left:",[0,18],";width:",[0,238],"}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick-content-tag{margin-bottom:",[0,10],"}\n.",[1],"custom-modal .",[1],"custom-nick-pop-container .",[1],"nick-content .",[1],"nick-placeholder{color:#666;font-size:",[0,24],";font-weight:500}\n.",[1],"custom-modal .",[1],"back-btn{height:",[0,72],";left:",[0,36],";position:absolute;top:",[0,56],";width:",[0,72],"}\n.",[1],"custom-modal .",[1],"confirm-btn{background-image:linear-gradient(179deg,rgba(255,231,173,.89) 19%,#ffe170);border-radius:",[0,44],";color:#2d120e;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,86],";-webkit-justify-content:center;justify-content:center;letter-spacing:0;margin:",[0,42]," auto 0;width:",[0,498],"}\n.",[1],"custom-modal .",[1],"confirm-btn,.",[1],"custom-modal .",[1],"custom-label-pop-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"custom-modal .",[1],"custom-label-pop-container{background:#fff;border-radius:",[0,24],";-webkit-flex-direction:column;flex-direction:column;height:",[0,658],";left:50%;position:relative;top:",[0,350],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,536],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"label-img{height:",[0,402],";margin-bottom:",[0,10],";text-align:center;width:",[0,536],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"label-img .",[1],"label-title{color:#333;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;height:",[0,42],";letter-spacing:0;line-height:",[0,42],";margin-top:",[0,278],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"label-img .",[1],"label-content{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,48],";font-weight:600;letter-spacing:0;line-height:",[0,66],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"label-img .",[1],"label-content-name{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600;letter-spacing:0;line-height:",[0,56],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"custom-btn{height:",[0,88],";margin-top:",[0,20],";width:",[0,446],"}\n.",[1],"custom-modal .",[1],"custom-label-pop-container .",[1],"custom-btn:first-of-type{margin-top:",[0,48],"}\n.",[1],"custom-modal .",[1],"close-btn{height:",[0,72],";left:50%;position:absolute;top:",[0,1046],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,72],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/ticketStub/template/_modal.wxss'))__COMMON_STYLESHEETS__['./pages/ticketStub/template/_modal.wxss']=["@-webkit-keyframes tilt{0%{opacity:0;-webkit-transform:rotateZ(15deg);transform:rotateZ(15deg)}\n100%{opacity:1;-webkit-transform:rotateZ(0);transform:rotateZ(0)}\n}@keyframes tilt{0%{opacity:0;-webkit-transform:rotateZ(15deg);transform:rotateZ(15deg)}\n100%{opacity:1;-webkit-transform:rotateZ(0);transform:rotateZ(0)}\n}.",[1],"my-modal{background:rgba(0,0,0,.7);bottom:0;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:10}\n.",[1],"my-modal-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"my-modal-container .",[1],"modal-img{-webkit-animation:tilt .5s ease-in forwards;animation:tilt .5s ease-in forwards;display:block;height:",[0,598],";margin:",[0,193]," auto 0;opacity:0;-webkit-transform:rotateZ(15deg);transform:rotateZ(15deg);width:",[0,599],"}\n.",[1],"my-modal-container .",[1],"modal-btn{height:",[0,110],";left:0;margin:0 auto;position:absolute;right:0;top:",[0,669],";width:",[0,445],"}\n.",[1],"my-modal-container .",[1],"modal-btn.",[1],"no-ticket{top:",[0,700],"}\n.",[1],"my-modal-container .",[1],"close-btn{height:",[0,52],";left:0;margin:0 auto;position:absolute;right:0;top:",[0,935],";width:",[0,52],"}\n.",[1],"my-modal-container .",[1],"close-btn .",[1],"close-btn-img{height:",[0,52],";width:",[0,52],"}\n.",[1],"my-modal-container .",[1],"err-modal-img{border-radius:",[0,7],";display:block;height:",[0,550],";margin:",[0,204]," auto 0;width:",[0,610],"}\n.",[1],"my-modal-container .",[1],"err-btn{height:",[0,116],";left:",[0,208],";position:absolute;top:",[0,532],";width:",[0,334],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/ticketStub/template/_movie-card.wxss'))__COMMON_STYLESHEETS__['./pages/ticketStub/template/_movie-card.wxss']=[".",[1],"movie-card{background:rgba(0,0,0,.4);border-radius:",[0,20],";height:auto;margin:0 auto;overflow:hidden;position:relative;width:92%}\n.",[1],"movie-card .",[1],"movie-container{display:-webkit-flex;display:flex;padding:",[0,30],";position:relative}\n.",[1],"movie-card .",[1],"movie-image{border-radius:",[0,10],";height:",[0,132],";width:",[0,93],"}\n.",[1],"movie-card .",[1],"movie-info{color:#fff;-webkit-flex:1;flex:1;font-family:PingFangSC-Regular;margin-left:",[0,20],";width:",[0,380],"}\n.",[1],"movie-card .",[1],"movie-info .",[1],"name{color:hsla(0,0%,100%,.9);font-family:PingFangSC-Semibold;font-size:",[0,32],";height:",[0,32],";line-height:",[0,32],";margin-top:",[0,12],"}\n.",[1],"movie-card .",[1],"movie-info .",[1],"category{color:#a4a1a2;font-size:",[0,24],";line-height:",[0,24],";margin-top:",[0,22],"}\n.",[1],"movie-card .",[1],"movie-info .",[1],"pub-desc{color:#a4a1a2;font-size:",[0,24],";line-height:",[0,24],";margin-top:",[0,12],"}\n.",[1],"movie-card .",[1],"movie-btn{-webkit-align-items:center;align-items:center;border-radius:",[0,32],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFang SC;font-size:",[0,36],";font-weight:400;height:",[0,65],";-webkit-justify-content:center;justify-content:center;line-height:",[0,65],";margin-top:",[0,23],";width:",[0,154],"}\n.",[1],"movie-card .",[1],"btn-presell{background:linear-gradient(180deg,#17bdf0,#298bea)}\n.",[1],"movie-card .",[1],"btn-buy{background:linear-gradient(180deg,#ff881f,#ff2917)}\n.",[1],"movie-card .",[1],"btn-wish{background:linear-gradient(180deg,#ff9e09,#ff7d07);color:#ffddcd}\n.",[1],"movie-card .",[1],"btn-wish-icon{background-image:url(https://obj.pipi.cn/festatic/common/image/53a5b5b91e025dadcc89dbaeb856f5ad.png);background-size:100% 100%;height:",[0,27],";width:",[0,32],"}\n.",[1],"movie-card .",[1],"btn-wish-text{letter-spacing:",[0,2],";margin-left:",[0,8],"}\n.",[1],"movie-card .",[1],"btn-wished{background:hsla(0,0%,100%,.1)}\n.",[1],"movie-card .",[1],"btn-wished-text{color:hsla(0,0%,100%,.4)}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",];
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
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/ticketStub/app.wxss"})();;__wxAppCode__['pages/ticketStub/template/_blind-box.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_blind-box.wxss"]],undefined,{path:"./pages/ticketStub/template/_blind-box.wxss"});__wxAppCode__['pages/ticketStub/template/_custom.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_custom.wxss"]],undefined,{path:"./pages/ticketStub/template/_custom.wxss"});__wxAppCode__['pages/ticketStub/template/_modal.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_modal.wxss"]],undefined,{path:"./pages/ticketStub/template/_modal.wxss"});__wxAppCode__['pages/ticketStub/template/_movie-card.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_movie-card.wxss"]],undefined,{path:"./pages/ticketStub/template/_movie-card.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/ticketStub/');$gwx49_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_0 || [];
function gz$gwx49_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'movieData']],[[7],[3,'tangData']]])
Z([3,'wrapper'])
Z([a,[3,'background-color: '],[[7],[3,'pageBgColor']]])
Z([3,'main-page'])
Z([3,'gotoListHandle'])
Z([3,'ticket-entrance'])
Z([3,'https://p0.pipi.cn/tangram/prod/d8d05d3f82b488ee752bb2ee0a05cc67.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'main-ticket-wrapper'])
Z([3,'bg-wrapper'])
Z([3,'bg-img'])
Z([[2,'||'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgImage']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgVideoCover']]])
Z([a,[3,'mask: linear-gradient('],z[2][2],[3,', transparent)']])
Z([3,'head-wrapper'])
Z([3,'https://p0.pipi.cn/tangram/prod/7806b5ec87a6c965d2567ad4d67f5466.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'bg-light'])
Z([3,'https://p0.pipi.cn/tangram/prod/2044a7c46ae9f1f9f846df005a899f0f.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'content-wrapper'])
Z([3,'ticket-light'])
Z([3,'https://p0.pipi.cn/tangram/prod/23e8d34ef20a2b0e4b8f0d61416131a9.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'ticket-info'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'rarityStubImage']])
Z([3,'ticket-info-bg'])
Z(z[20])
Z([3,'ticket-info-top'])
Z([a,z[2][1],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgColor']]])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'isHiddenModel']]],[[2,'==='],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgType']],[1,1]]])
Z([1,true])
Z([3,'ticket-video'])
Z([1,false])
Z(z[28])
Z(z[26])
Z(z[26])
Z([3,'fill'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgVideoCover']])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgVideo']])
Z([3,'ticket-img'])
Z([[2,'||'],[[2,'||'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubHiddenImage']],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgImage']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'stubBgVideoCover']]])
Z([3,'ticket-info-middle'])
Z([3,'left'])
Z([3,'trapezoid top'])
Z([a,z[2][1],z[24][2]])
Z([3,'trapezoid bottom'])
Z([a,z[2][1],z[24][2]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'tangData']],[3,'showTicketSerialNum']],[[6],[[7],[3,'tangData']],[3,'leftCharacterImg']]],[[6],[[7],[3,'tangData']],[3,'rightCharacterImg']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'serialNumBgImage']]])
Z([3,'serial-num'])
Z([a,z[2][1],z[24][2],[3,'; background-image: url('],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'serialNumBgImage']],[3,')']])
Z([3,'serial-num-img'])
Z([[6],[[7],[3,'tangData']],[3,'leftCharacterImg']])
Z([3,'1'])
Z(z[46])
Z([[6],[[7],[3,'tangData']],[3,'rightCharacterImg']])
Z([3,'middle'])
Z([a,z[2][1],z[24][2]])
Z([3,'line'])
Z([3,'right'])
Z(z[39])
Z([a,z[2][1],z[24][2]])
Z(z[41])
Z([a,z[2][1],z[24][2]])
Z([3,'ticket-info-bottom'])
Z([a,z[2][1],z[24][2]])
Z([3,'movie-name'])
Z([a,[3,'color: '],[[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'fontColor']]])
Z([a,[[6],[[7],[3,'movieData']],[3,'nm']]])
Z([3,'movie-date'])
Z([a,[3,'bcolor: '],z[62][2]])
Z([a,[[2,'||'],[[6],[[7],[3,'movieData']],[3,'rt']],[[6],[[7],[3,'movieData']],[3,'pubDate']]]])
Z([3,'movie-cinema'])
Z([a,z[62][1],z[62][2]])
Z([a,[[2,'?:'],[[6],[[7],[3,'tangData']],[3,'showTicketInfo']],[1,'06排06座 6号激光厅 猫眼影院'],[1,'']]])
Z([3,'movie-line'])
Z([3,'movie-user'])
Z([a,z[62][1],z[62][2]])
Z([3,'@喵小娱 '])
Z([3,'text'])
Z([3,'专属'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'tangData']],[3,'ticketConfigList']],[1,0]],[3,'stubList']],[1,0]],[3,'rarityStubLogo']])
Z([3,'ticket-rarity-logo'])
Z(z[76])
Z([[6],[[7],[3,'tangData']],[3,'mainBadgeImage']])
Z([3,'ticket-corner'])
Z(z[79])
Z([3,'main-content-wrapper'])
Z([3,'create'])
Z([3,'ticket-btn'])
Z([3,'https://p0.pipi.cn/tangram/prod/fa955d07c3aedb9368182ac9375ac0c4.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'ticket-title'])
Z([3,'ticket-title-icon'])
Z([3,'https://p0.pipi.cn/tangram/prod/7f238e3f7dc483d37f3d21b5139d55bc.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([a,[3,'共'],[[7],[3,'ticketLength']],[3,'款票根 购票随机获得1款']])
Z(z[87])
Z([3,'https://p0.pipi.cn/tangram/prod/a0233e37a950e8a623b3b6f73f48a966.png?imageMogr2/thumbnail/2500x2500%253E'])
Z([3,'ticket-list'])
Z([3,'i'])
Z([3,'list'])
Z([[7],[3,'allStubList']])
Z(z[93])
Z([3,'ticket-list-wrapper'])
Z(z[19])
Z([[6],[[7],[3,'list']],[3,'rarityStubImage']])
Z(z[21])
Z(z[99])
Z(z[23])
Z([a,z[2][1],[[6],[[7],[3,'list']],[3,'stubBgColor']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'list']],[3,'isHiddenModel']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'stubBgType']],[1,1]]])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[28])
Z(z[26])
Z(z[26])
Z(z[32])
Z([[6],[[7],[3,'list']],[3,'stubBgVideoCover']])
Z([[6],[[7],[3,'list']],[3,'stubBgVideo']])
Z(z[35])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'list']],[3,'stubHiddenImage']],[[6],[[7],[3,'list']],[3,'stubBgImage']]],[[6],[[7],[3,'list']],[3,'stubBgVideoCover']]])
Z(z[37])
Z(z[38])
Z(z[39])
Z([a,z[2][1],z[103][2]])
Z(z[41])
Z([a,z[2][1],z[103][2]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'tangData']],[3,'showTicketSerialNum']],[[6],[[7],[3,'tangData']],[3,'leftCharacterImg']]],[[6],[[7],[3,'tangData']],[3,'rightCharacterImg']]],[[6],[[7],[3,'list']],[3,'serialNumBgImage']]])
Z(z[44])
Z([a,z[2][1],z[103][2],z[45][3],[[6],[[7],[3,'list']],[3,'serialNumBgImage']],z[45][5]])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[46])
Z(z[50])
Z([3,'left-triangle'])
Z([a,[3,'border-left: 12rpx solid '],z[2][2]])
Z(z[51])
Z([a,z[2][1],z[103][2]])
Z(z[53])
Z([3,'right-triangle'])
Z([a,[3,'border-right: 12rpx solid '],z[2][2]])
Z(z[54])
Z(z[39])
Z([a,z[2][1],z[103][2]])
Z(z[41])
Z([a,z[2][1],z[103][2]])
Z(z[59])
Z([a,z[2][1],z[103][2]])
Z(z[61])
Z([a,z[62][1],[[6],[[7],[3,'list']],[3,'fontColor']]])
Z([a,z[63][1]])
Z(z[64])
Z([a,z[62][1],z[145][2]])
Z([a,z[66][1]])
Z(z[67])
Z([a,z[62][1],z[145][2]])
Z([a,z[69][1]])
Z(z[70])
Z(z[71])
Z([a,z[62][1],z[145][2]])
Z([3,'@喵小娱'])
Z(z[74])
Z(z[75])
Z([[6],[[7],[3,'list']],[3,'rarityStubLogo']])
Z(z[77])
Z(z[159])
Z([[6],[[7],[3,'list']],[3,'stubCornerImage']])
Z(z[80])
Z(z[162])
Z([3,'movie-wrapper'])
Z([[7],[3,'movieData']])
Z([[9],[[8],'movie',[[7],[3,'movieData']]],[[8],'SHOW_ST',[[7],[3,'SHOW_ST']]]])
Z([3,'movieCard'])
Z([[6],[[7],[3,'tangData']],[3,'ruleContent']])
Z([3,'rule-wrapper'])
Z([3,'rule-title'])
Z(z[87])
Z(z[88])
Z([3,'活动规则'])
Z(z[87])
Z(z[91])
Z([3,'rule-content'])
Z([a,[[6],[[7],[3,'tangData']],[3,'ruleContent']]])
Z([[7],[3,'showModal']])
Z([[9],[[9],[[9],[[8],'visible',[[7],[3,'showModal']]],[[8],'modalType',[[7],[3,'modalType']]]],[[8],'modalImg',[[7],[3,'modalImg']]]],[[8],'movieId',[[6],[[7],[3,'tangData']],[3,'movieId']]]])
Z([3,'modal'])
Z([[7],[3,'showErrModal']])
Z([[9],[[8],'visibleErr',[[7],[3,'showErrModal']]],[[8],'modalImg',[[7],[3,'modalImg']]]])
Z([3,'errModal'])
Z([[7],[3,'couponInfo']])
Z([3,'coupon-wrapper'])
Z([3,'coupon-content'])
Z([3,'coupon-info'])
Z([3,'coupon-left-info'])
Z([3,'coupon-value'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'value']]])
Z([3,'coupon-unit'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'unit']]])
Z([3,'coupon-divider'])
Z([3,'coupon-type'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'typeDesc']]])
Z([3,'coupon-right-info'])
Z([3,'coupon-title'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'title']]])
Z([3,'coupon-desc'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'desc']]])
Z(z[194])
Z([3,'coupon-validity-date'])
Z([a,[[6],[[7],[3,'couponInfo']],[3,'validityDesc']]])
Z([3,'toMovie'])
Z([3,'to-movie-btn'])
Z([3,'widthFix'])
Z([3,'https://obj.pipi.cn/festatic/common/image/0798d643b86b8320b974756fef37c299.png'])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_0=true;
var x=['./pages/ticketStub/activity.wxml','template/_movie-card.wxml','template/_modal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_0_1()
var cF=e_[x[0]].i
var hG=e_[x[0]].j
_ai(cF,x[1],e_,x[0],1,1)
_ai(cF,x[2],e_,x[0],1,42)
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',3,e,s,gg)
var eN=_mz(z,'image',['bindtap',4,'class',1,'src',2],[],e,s,gg)
_(tM,eN)
var bO=_n('view')
_rz(z,bO,'class',7,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',8,e,s,gg)
var xQ=_mz(z,'image',['class',9,'src',1,'style',2],[],e,s,gg)
_(oP,xQ)
var oR=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oP,oR)
var fS=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oP,fS)
_(bO,oP)
var cT=_n('view')
_rz(z,cT,'class',16,e,s,gg)
var hU=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(cT,hU)
var oV=_n('view')
_rz(z,oV,'class',19,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,20,e,s,gg)){cW.wxVkey=1
var aZ=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(cW,aZ)
}
var t1=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,25,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'video',['autoplay',26,'class',1,'controls',2,'enableProgressGesture',3,'loop',4,'muted',5,'objectFit',6,'poster',7,'src',8],[],e,s,gg)
_(e2,b3)
}
else{e2.wxVkey=2
var o4=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(e2,o4)
}
e2.wxXCkey=1
_(oV,t1)
var x5=_n('view')
_rz(z,x5,'class',37,e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',38,e,s,gg)
var c8=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
_(f7,c8)
var h9=_mz(z,'view',['class',41,'style',1],[],e,s,gg)
_(f7,h9)
_(x5,f7)
var o6=_v()
_(x5,o6)
if(_oz(z,43,e,s,gg)){o6.wxVkey=1
var o0=_mz(z,'view',['class',44,'style',1],[],e,s,gg)
var cAB=_mz(z,'image',['class',46,'src',1],[],e,s,gg)
_(o0,cAB)
var oBB=_oz(z,48,e,s,gg)
_(o0,oBB)
var lCB=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(o0,lCB)
_(o6,o0)
}
else{o6.wxVkey=2
var aDB=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',53,e,s,gg)
_(aDB,tEB)
_(o6,aDB)
}
var eFB=_n('view')
_rz(z,eFB,'class',54,e,s,gg)
var bGB=_mz(z,'view',['class',55,'style',1],[],e,s,gg)
_(eFB,bGB)
var oHB=_mz(z,'view',['class',57,'style',1],[],e,s,gg)
_(eFB,oHB)
_(x5,eFB)
o6.wxXCkey=1
_(oV,x5)
var xIB=_mz(z,'view',['class',59,'style',1],[],e,s,gg)
var oJB=_mz(z,'view',['class',61,'style',1],[],e,s,gg)
var fKB=_oz(z,63,e,s,gg)
_(oJB,fKB)
_(xIB,oJB)
var cLB=_mz(z,'view',['class',64,'style',1],[],e,s,gg)
var hMB=_oz(z,66,e,s,gg)
_(cLB,hMB)
_(xIB,cLB)
var oNB=_mz(z,'view',['class',67,'style',1],[],e,s,gg)
var cOB=_oz(z,69,e,s,gg)
_(oNB,cOB)
_(xIB,oNB)
var oPB=_n('view')
_rz(z,oPB,'class',70,e,s,gg)
_(xIB,oPB)
var lQB=_mz(z,'view',['class',71,'style',1],[],e,s,gg)
var aRB=_oz(z,73,e,s,gg)
_(lQB,aRB)
var tSB=_n('span')
_rz(z,tSB,'class',74,e,s,gg)
var eTB=_oz(z,75,e,s,gg)
_(tSB,eTB)
_(lQB,tSB)
_(xIB,lQB)
_(oV,xIB)
var oX=_v()
_(oV,oX)
if(_oz(z,76,e,s,gg)){oX.wxVkey=1
var bUB=_mz(z,'image',['class',77,'src',1],[],e,s,gg)
_(oX,bUB)
}
var lY=_v()
_(oV,lY)
if(_oz(z,79,e,s,gg)){lY.wxVkey=1
var oVB=_mz(z,'image',['class',80,'src',1],[],e,s,gg)
_(lY,oVB)
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(cT,oV)
_(bO,cT)
_(tM,bO)
var xWB=_n('view')
_rz(z,xWB,'class',82,e,s,gg)
var fYB=_mz(z,'image',['bindtap',83,'class',1,'src',2],[],e,s,gg)
_(xWB,fYB)
var cZB=_n('view')
_rz(z,cZB,'class',86,e,s,gg)
var h1B=_mz(z,'image',['class',87,'src',1],[],e,s,gg)
_(cZB,h1B)
var o2B=_oz(z,89,e,s,gg)
_(cZB,o2B)
var c3B=_mz(z,'image',['class',90,'src',1],[],e,s,gg)
_(cZB,c3B)
_(xWB,cZB)
var o4B=_n('view')
_rz(z,o4B,'class',92,e,s,gg)
var l5B=_v()
_(o4B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_n('view')
_rz(z,xAC,'class',97,e8B,t7B,gg)
var oBC=_n('view')
_rz(z,oBC,'class',98,e8B,t7B,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,99,e8B,t7B,gg)){fCC.wxVkey=1
var oFC=_mz(z,'image',['class',100,'src',1],[],e8B,t7B,gg)
_(fCC,oFC)
}
var cGC=_mz(z,'view',['class',102,'style',1],[],e8B,t7B,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,104,e8B,t7B,gg)){oHC.wxVkey=1
var lIC=_mz(z,'video',['autoplay',105,'class',1,'controls',2,'enableProgressGesture',3,'loop',4,'muted',5,'objectFit',6,'poster',7,'src',8],[],e8B,t7B,gg)
_(oHC,lIC)
}
else{oHC.wxVkey=2
var aJC=_mz(z,'image',['class',114,'src',1],[],e8B,t7B,gg)
_(oHC,aJC)
}
oHC.wxXCkey=1
_(oBC,cGC)
var tKC=_n('view')
_rz(z,tKC,'class',116,e8B,t7B,gg)
var bMC=_n('view')
_rz(z,bMC,'class',117,e8B,t7B,gg)
var oNC=_mz(z,'view',['class',118,'style',1],[],e8B,t7B,gg)
_(bMC,oNC)
var xOC=_mz(z,'view',['class',120,'style',1],[],e8B,t7B,gg)
_(bMC,xOC)
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,122,e8B,t7B,gg)){eLC.wxVkey=1
var oPC=_mz(z,'view',['class',123,'style',1],[],e8B,t7B,gg)
var fQC=_mz(z,'image',['class',125,'src',1],[],e8B,t7B,gg)
_(oPC,fQC)
var cRC=_oz(z,127,e8B,t7B,gg)
_(oPC,cRC)
var hSC=_mz(z,'image',['class',128,'src',1],[],e8B,t7B,gg)
_(oPC,hSC)
_(eLC,oPC)
}
else{eLC.wxVkey=2
var oTC=_mz(z,'view',['class',130,'style',1],[],e8B,t7B,gg)
_(eLC,oTC)
var cUC=_mz(z,'view',['class',132,'style',1],[],e8B,t7B,gg)
var oVC=_n('view')
_rz(z,oVC,'class',134,e8B,t7B,gg)
_(cUC,oVC)
_(eLC,cUC)
var lWC=_mz(z,'view',['class',135,'style',1],[],e8B,t7B,gg)
_(eLC,lWC)
}
var aXC=_n('view')
_rz(z,aXC,'class',137,e8B,t7B,gg)
var tYC=_mz(z,'view',['class',138,'style',1],[],e8B,t7B,gg)
_(aXC,tYC)
var eZC=_mz(z,'view',['class',140,'style',1],[],e8B,t7B,gg)
_(aXC,eZC)
_(tKC,aXC)
eLC.wxXCkey=1
_(oBC,tKC)
var b1C=_mz(z,'view',['class',142,'style',1],[],e8B,t7B,gg)
var o2C=_mz(z,'view',['class',144,'style',1],[],e8B,t7B,gg)
var x3C=_oz(z,146,e8B,t7B,gg)
_(o2C,x3C)
_(b1C,o2C)
var o4C=_mz(z,'view',['class',147,'style',1],[],e8B,t7B,gg)
var f5C=_oz(z,149,e8B,t7B,gg)
_(o4C,f5C)
_(b1C,o4C)
var c6C=_mz(z,'view',['class',150,'style',1],[],e8B,t7B,gg)
var h7C=_oz(z,152,e8B,t7B,gg)
_(c6C,h7C)
_(b1C,c6C)
var o8C=_n('view')
_rz(z,o8C,'class',153,e8B,t7B,gg)
_(b1C,o8C)
var c9C=_mz(z,'view',['class',154,'style',1],[],e8B,t7B,gg)
var o0C=_oz(z,156,e8B,t7B,gg)
_(c9C,o0C)
var lAD=_n('text')
_rz(z,lAD,'class',157,e8B,t7B,gg)
var aBD=_oz(z,158,e8B,t7B,gg)
_(lAD,aBD)
_(c9C,lAD)
_(b1C,c9C)
_(oBC,b1C)
var cDC=_v()
_(oBC,cDC)
if(_oz(z,159,e8B,t7B,gg)){cDC.wxVkey=1
var tCD=_mz(z,'image',['class',160,'src',1],[],e8B,t7B,gg)
_(cDC,tCD)
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,162,e8B,t7B,gg)){hEC.wxVkey=1
var eDD=_mz(z,'image',['class',163,'src',1],[],e8B,t7B,gg)
_(hEC,eDD)
}
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,oBC)
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,95,a6B,e,s,gg,l5B,'list','i','i')
_(xWB,o4B)
var bED=_n('view')
_rz(z,bED,'class',165,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,166,e,s,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
var oHD=_oz(z,168,e,s,gg)
var fID=_gd(x[0],oHD,e_,d_)
if(fID){
var cJD=_1z(z,167,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[0],1,7587)
}
oFD.wxXCkey=1
_(xWB,bED)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,169,e,s,gg)){oXB.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',170,e,s,gg)
var oLD=_n('view')
_rz(z,oLD,'class',171,e,s,gg)
var cMD=_mz(z,'image',['class',172,'src',1],[],e,s,gg)
_(oLD,cMD)
var oND=_oz(z,174,e,s,gg)
_(oLD,oND)
var lOD=_mz(z,'image',['class',175,'src',1],[],e,s,gg)
_(oLD,lOD)
_(hKD,oLD)
var aPD=_n('view')
_rz(z,aPD,'class',177,e,s,gg)
var tQD=_oz(z,178,e,s,gg)
_(aPD,tQD)
_(hKD,aPD)
_(oXB,hKD)
}
oXB.wxXCkey=1
_(tM,xWB)
_(cI,tM)
var oJ=_v()
_(cI,oJ)
if(_oz(z,179,e,s,gg)){oJ.wxVkey=1
var eRD=_v()
_(oJ,eRD)
var bSD=_oz(z,181,e,s,gg)
var oTD=_gd(x[0],bSD,e_,d_)
if(oTD){
var xUD=_1z(z,180,e,s,gg) || {}
var cur_globalf=gg.f
eRD.wxXCkey=3
oTD(xUD,xUD,eRD,gg)
gg.f=cur_globalf
}
else _w(bSD,x[0],1,8167)
}
var lK=_v()
_(cI,lK)
if(_oz(z,182,e,s,gg)){lK.wxVkey=1
var oVD=_v()
_(lK,oVD)
var fWD=_oz(z,184,e,s,gg)
var cXD=_gd(x[0],fWD,e_,d_)
if(cXD){
var hYD=_1z(z,183,e,s,gg) || {}
var cur_globalf=gg.f
oVD.wxXCkey=3
cXD(hYD,hYD,oVD,gg)
gg.f=cur_globalf
}
else _w(fWD,x[0],1,8304)
}
var aL=_v()
_(cI,aL)
if(_oz(z,185,e,s,gg)){aL.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',186,e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',187,e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',188,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',189,e,s,gg)
var a4D=_n('view')
_rz(z,a4D,'class',190,e,s,gg)
var t5D=_oz(z,191,e,s,gg)
_(a4D,t5D)
var e6D=_n('text')
_rz(z,e6D,'class',192,e,s,gg)
var b7D=_oz(z,193,e,s,gg)
_(e6D,b7D)
_(a4D,e6D)
_(l3D,a4D)
var o8D=_n('view')
_rz(z,o8D,'class',194,e,s,gg)
_(l3D,o8D)
var x9D=_n('view')
_rz(z,x9D,'class',195,e,s,gg)
var o0D=_oz(z,196,e,s,gg)
_(x9D,o0D)
_(l3D,x9D)
_(o2D,l3D)
var fAE=_n('view')
_rz(z,fAE,'class',197,e,s,gg)
var cBE=_n('view')
_rz(z,cBE,'class',198,e,s,gg)
var hCE=_oz(z,199,e,s,gg)
_(cBE,hCE)
_(fAE,cBE)
var oDE=_n('view')
_rz(z,oDE,'class',200,e,s,gg)
var cEE=_oz(z,201,e,s,gg)
_(oDE,cEE)
_(fAE,oDE)
var oFE=_n('view')
_rz(z,oFE,'class',202,e,s,gg)
_(fAE,oFE)
var lGE=_n('view')
_rz(z,lGE,'class',203,e,s,gg)
var aHE=_oz(z,204,e,s,gg)
_(lGE,aHE)
_(fAE,lGE)
_(o2D,fAE)
_(c1D,o2D)
var tIE=_mz(z,'image',['bindtap',205,'class',1,'mode',2,'src',3],[],e,s,gg)
_(c1D,tIE)
_(oZD,c1D)
_(aL,oZD)
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(oH,cI)
}
var eJE=_mz(z,'exception',['bindrefresh',209,'type',1,'visible',2],[],e,s,gg)
_(r,eJE)
_ic(x[3],e_,x[0],e,s,r,gg);
oH.wxXCkey=1
cF.pop()
cF.pop()
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/activity.wxml'] = [$gwx49_XC_0, './pages/ticketStub/activity.wxml'];else __wxAppCode__['pages/ticketStub/activity.wxml'] = $gwx49_XC_0( './pages/ticketStub/activity.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketStub/activity.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_movie-card.wxss"],[2,"./pages/ticketStub/template/_modal.wxss"],"@font-face{font-family:YOUSHEhaoshenti;src:url(https://obj.pipi.cn/festatic/common/media/1731643024513-YSHaoShenTi-2.ttf)}\n@font-face{font-family:MaoYanHeiTi-H1-H1;src:url(https://obj.pipi.cn/festatic/common/media/1596176912200-MaoYanHeiTi.otf)}\n.",[1],"user-not-select{-webkit-touch-callout:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}\n.",[1],"wrapper,.",[1],"wrapper .",[1],"main-page{min-height:100vh;position:relative}\n.",[1],"wrapper .",[1],"main-page{width:100vw}\n.",[1],"wrapper .",[1],"main-page .",[1],"ticket-entrance{-webkit-touch-callout:none;height:",[0,163],";position:fixed;right:0;top:",[0,200],";-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:",[0,36],";z-index:4}\n.",[1],"wrapper .",[1],"main-page .",[1],"head-wrapper{display:block;height:8.9vw;left:25vw;position:absolute;top:",[0,50],";width:50vw;z-index:1}\n.",[1],"wrapper .",[1],"main-ticket-wrapper{position:relative}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"bg-wrapper{height:",[0,1033],";left:0;position:absolute;width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"bg-light{height:",[0,1033],";left:0;position:absolute;top:0}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"bg-img,.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"bg-light{-webkit-touch-callout:none;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"bg-img{-webkit-filter:blur(",[0,225],");filter:blur(",[0,225],");height:100%;opacity:.5}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"content-wrapper{padding-top:",[0,55],";position:relative}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-light{-webkit-touch-callout:none;display:block;height:13.6vw;margin:0 auto;pointer-events:none;position:relative;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:67.3%;z-index:4}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info{display:block;margin:",[0,-10]," auto 0;min-width:",[0,391],";position:relative;width:52.13%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bg{-webkit-touch-callout:none;height:100%;left:0;pointer-events:none;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:100%;z-index:2}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-top{border-radius:",[0,12]," ",[0,12]," 0 0;box-sizing:border-box;height:",[0,553],";padding:",[0,13]," ",[0,13]," 0;position:relative;width:100%;z-index:3}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-top .",[1],"ticket-video{border-radius:",[0,6],";height:100%;position:relative;width:100%;z-index:3}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-top .",[1],"ticket-img{-webkit-touch-callout:none;border-radius:",[0,6],";display:block;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-middle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-middle .",[1],"serial-num{-webkit-align-items:center;align-items:center;background-repeat:no-repeat;background-size:cover;color:#fff;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-family:MaoYanHeiTi-H1-H1;font-size:",[0,20],";height:",[0,36],";-webkit-justify-content:center;justify-content:center;position:absolute;width:100%;z-index:1}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-middle .",[1],"serial-num-bg{-webkit-touch-callout:none;height:100%;left:0;pointer-events:none;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"serial-num-img{height:",[0,20],";position:relative}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"serial-num-img:first-of-type{margin-right:",[0,6],";width:",[0,16],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"serial-num-img:last-of-type{margin-left:",[0,5],";width:",[0,80],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"trapezoid{height:",[0,18],";overflow:hidden;position:relative;width:",[0,16],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"left .",[1],"top{-webkit-clip-path:polygon(100% 0,0 0,100% 100%);clip-path:polygon(100% 0,0 0,100% 100%)}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"left .",[1],"bottom{-webkit-clip-path:polygon(100% 0,0 100%,100% 100%);clip-path:polygon(100% 0,0 100%,100% 100%)}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"middle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:",[0,36],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"middle .",[1],"line{background-image:linear-gradient(90deg,rgba(0,0,0,.5) 50%,transparent 0);background-repeat:repeat-x;background-size:11.11% 100%;-webkit-flex:1;flex:1;height:",[0,6],";margin-left:5.5%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"right .",[1],"top{-webkit-clip-path:polygon(0 100%,0 0,100% 0);clip-path:polygon(0 100%,0 0,100% 0)}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"right .",[1],"bottom{-webkit-clip-path:polygon(0 0,0 100%,100% 100%);clip-path:polygon(0 0,0 100%,100% 100%)}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom{border-radius:0 0 ",[0,12]," ",[0,12],";padding:",[0,12]," ",[0,18]," ",[0,18],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-name{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,25],";height:",[0,25],";line-height:",[0,25],";max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"add-width{max-width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-cinema,.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-date{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,16],";height:",[0,16],";line-height:",[0,16],";margin-top:",[0,12],";opacity:.9}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-line{background-color:hsla(0,0%,100%,.8);height:",[0,1],";margin:",[0,14]," 0 ",[0,16],";width:100%}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-user{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,20],";line-height:",[0,20],"}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-info-bottom .",[1],"movie-user .",[1],"text{opacity:.8}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-rarity-logo{bottom:",[0,80],";height:",[0,114],";right:",[0,-8],";width:",[0,126],";z-index:4}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-corner,.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-rarity-logo{-webkit-touch-callout:none;pointer-events:none;position:absolute;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}\n.",[1],"wrapper .",[1],"main-ticket-wrapper .",[1],"ticket-corner{height:",[0,159],";left:",[0,-82],";top:",[0,360],";width:",[0,163],";z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-btn{display:block;height:",[0,100],";margin-top:",[0,56],";position:relative;width:",[0,533],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-title{margin-top:",[0,60],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-title,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-title{-webkit-align-items:center;align-items:center;color:#ededed;display:-webkit-flex;display:flex;font-family:YOUSHEhaoshenti;font-size:",[0,38],";height:",[0,56],";-webkit-justify-content:center;justify-content:center}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-title{margin:",[0,30]," auto}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-title-icon,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-title-icon{height:",[0,56],";width:",[0,33],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-title-icon:first-of-type,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-title-icon:first-of-type{margin-right:",[0,10],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-title-icon:last-of-type,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-title-icon:last-of-type{margin-left:",[0,10],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-list{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:",[0,50]," ",[0,30],";width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-list-wrapper{margin-bottom:",[0,40],";margin-right:2.22%;width:31.85%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-list-wrapper:nth-of-type(3n){margin-right:0}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info{display:block;position:relative;width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bg{-webkit-touch-callout:none;height:100%;left:0;pointer-events:none;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:100%;z-index:2}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-top{border-radius:",[0,12]," ",[0,12]," 0 0;box-sizing:border-box;height:",[0,314],";padding:",[0,10]," ",[0,10]," 0;position:relative;width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-video{border-radius:",[0,6],";height:100%;position:relative;width:100%;z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-img{border-radius:",[0,6],";display:block;height:100%;position:relative;width:100%;z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-img,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-rarity-logo{-webkit-touch-callout:none;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-rarity-logo{bottom:",[0,54],";height:",[0,70],";position:absolute;right:",[0,-4],";width:",[0,80],";z-index:4}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info .",[1],"ticket-corner{-webkit-touch-callout:none;height:",[0,34],";pointer-events:none;position:absolute;right:0;top:0;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;width:",[0,80],";z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"serial-num{-webkit-align-items:center;align-items:center;background-repeat:no-repeat;background-size:cover;color:#fff;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-family:MaoYanHeiTi-H1-H1;font-size:",[0,14],";height:",[0,26],";-webkit-justify-content:center;justify-content:center;position:absolute;width:100%;z-index:1}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"serial-num-bg{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"middle{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;height:",[0,28],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"middle .",[1],"line{background-image:linear-gradient(90deg,rgba(0,0,0,.5) 50%,transparent 0);background-repeat:repeat-x;background-size:11.11% 100%;-webkit-flex:1;flex:1;height:",[0,4],";margin-left:5.5%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"left-triangle{border-bottom:",[0,13]," solid transparent;border-left:",[0,12]," solid #87ceeb;border-top:",[0,13]," solid transparent;left:0;position:absolute;top:0;z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"right-triangle{border-bottom:",[0,13]," solid transparent;border-right:",[0,12]," solid #87ceeb;border-top:",[0,13]," solid transparent;position:absolute;right:0;top:0;z-index:3}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"right .",[1],"top{-webkit-clip-path:polygon(0 100%,0 0,100% 0);clip-path:polygon(0 100%,0 0,100% 0)}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-middle .",[1],"right .",[1],"bottom{-webkit-clip-path:polygon(0 0,0 100%,100% 100%);clip-path:polygon(0 0,0 100%,100% 100%)}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"serial-num-img{height:",[0,12],";position:relative}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"serial-num-img:first-of-type{margin-right:",[0,6],";width:",[0,10],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"serial-num-img:last-of-type{margin-left:",[0,5],";width:",[0,64],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"trapezoid{height:",[0,14],";overflow:hidden;position:relative;width:",[0,13],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"left .",[1],"top{-webkit-clip-path:polygon(100% 0,0 0,100% 100%);clip-path:polygon(100% 0,0 0,100% 100%)}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"left .",[1],"bottom{-webkit-clip-path:polygon(100% 0,0 100%,100% 100%);clip-path:polygon(100% 0,0 100%,100% 100%)}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom{border-radius:0 0 ",[0,12]," ",[0,12],";padding:0 ",[0,12]," ",[0,12],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"movie-name{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,28],";height:",[0,28],";line-height:",[0,28],";margin-left:-50%;overflow:hidden;text-overflow:ellipsis;-webkit-transform:scale(.5);transform:scale(.5);white-space:nowrap;width:200%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"add-width{max-width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"movie-cinema,.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"movie-date{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,20],";line-height:",[0,20],";margin-left:-50%;margin-top:",[0,-4],";opacity:.9;overflow:hidden;text-overflow:ellipsis;-webkit-transform:scale(.5);transform:scale(.5);white-space:nowrap;width:200%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"movie-line{background-color:#fff;height:",[0,1],";margin:",[0,8]," 0 ",[0,10],";width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"movie-user{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,12],";height:",[0,12],";line-height:",[0,12],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"ticket-info-bottom .",[1],"text{opacity:.8}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"movie-wrapper{margin-bottom:",[0,30],";width:100%}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-wrapper{margin:",[0,30],"}\n.",[1],"wrapper .",[1],"main-content-wrapper .",[1],"rule-content{background:rgba(0,0,0,.4);border-radius:",[0,20],";box-sizing:border-box;color:#f0edef;display:block;font-family:PingFangSC-Regular;font-size:",[0,23],";line-height:",[0,40],";padding:",[0,30]," ",[0,28],";text-align:justify;white-space:pre-wrap;width:100%}\n.",[1],"wrapper .",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"coupon-wrapper{background:rgba(0,0,0,.7);height:100%;left:0;position:fixed;top:0;width:100%;z-index:10}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content{-webkit-align-items:center;align-items:center;background-image:url(https://obj.pipi.cn/festatic/common/image/698e7c92f5174091b7f005ee1eaaf222.png);background-repeat:no-repeat;background-size:100%;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,586],";-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,240]," auto 0;position:relative;width:",[0,620],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-info{background-image:url(https://obj.pipi.cn/festatic/common/image/83f6d7867b2cff72c5bec8fedc22bb5c.png);background-repeat:no-repeat;background-size:100%;display:-webkit-flex;display:flex;height:",[0,190],";margin-top:",[0,130],";width:",[0,498],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-left-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;width:",[0,168],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-left-info .",[1],"coupon-value{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,42],";font-weight:400;height:",[0,36],";letter-spacing:0;line-height:",[0,36],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-left-info .",[1],"coupon-unit{font-size:",[0,22],";line-height:",[0,36],";margin-left:",[0,10],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-left-info .",[1],"coupon-divider{background-color:#fff;border-radius:",[0,2],";height:",[0,4],";margin:",[0,20]," 0 ",[0,18],";opacity:.5;width:",[0,96],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-left-info .",[1],"coupon-type{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,20],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-right-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:",[0,330],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-right-info .",[1],"coupon-title{color:#181818;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,24],";margin:",[0,30]," 0 ",[0,16]," ",[0,20],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-right-info .",[1],"coupon-desc{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,20],";margin-left:",[0,20],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-right-info .",[1],"coupon-divider{background-color:#ededed;border-radius:",[0,2],";height:",[0,4],";margin:",[0,48]," 0 ",[0,12]," ",[0,2],";width:",[0,320],"}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"coupon-right-info .",[1],"coupon-validity-date{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,20],";margin-left:",[0,20],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"coupon-wrapper .",[1],"coupon-content .",[1],"to-movie-btn{margin-bottom:",[0,40],";width:",[0,536],"}\n",],undefined,{path:"./pages/ticketStub/activity.wxss"});
}$gwx49_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_1 || [];
function gz$gwx49_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showError']]])
Z([3,'wrapper'])
Z([3,'head-img'])
Z([3,'https://obj.pipi.cn/festatic/common/image/d2d9134283f9e27a8bfd2bbc27e6651c.png'])
Z([3,'viewSlide'])
Z([3,'print-entry-img scroll-view-stats'])
Z([1,0])
Z([3,'print-entry-click'])
Z([3,'b_movie_0vjvk1kz_mv'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/3746358fb26b9d69e0626df695c44f5f.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'user-info'])
Z([3,'avatar'])
Z([[7],[3,'avatarUrl']])
Z([3,'content'])
Z([3,'name'])
Z([a,[[7],[3,'nickName']]])
Z([3,'info'])
Z([a,[3,'已收藏 '],[[7],[3,'total']],[3,' 张数字票根']])
Z([3,'entry'])
Z([3,'goToRecordList'])
Z([3,'record scroll-view-stats'])
Z([3,'b_movie_1jewsd25_mv'])
Z([3,'赠领记录'])
Z([[7],[3,'redDot']])
Z([3,'red-dot'])
Z([3,'goToOrderList'])
Z([3,'order scroll-view-stats'])
Z(z[8])
Z([3,'票根订单'])
Z([3,'stub-list'])
Z([[2,'||'],[[2,'>'],[[7],[3,'unclaimedStub']],[1,0]],[[2,'>'],[[6],[[7],[3,'stubList']],[3,'length']],[1,0]]])
Z([[2,'>'],[[7],[3,'unclaimedStub']],[1,0]])
Z([3,'viewUnclaimedSlide'])
Z([a,[3,'unclaimed-stub '],[[2,'?:'],[[2,'==='],[[7],[3,'unclaimedStub']],[1,1]],[1,''],[1,'unclaimed-stub-prefix']],[3,' scroll-view-stats']])
Z([3,'b_movie_pf6v0aca_mc'])
Z([[9],[[9],[[8],'movie_id',[1,'']],[[8],'type',[1,1]]],[[8],'index',[1,0]]])
Z([3,'b_movie_pf6v0aca_mv'])
Z([3,'unclaimed-cover'])
Z([3,'https://obj.pipi.cn/festatic/common/image/b68b9f66bcfc5063c9ac4178101e689d.png'])
Z([3,'unclaimed-light'])
Z([3,'https://obj.pipi.cn/festatic/common/image/93986a498d29b3219f6f3f6b6b9ed47b.png'])
Z([3,'unclaimed-stub-num'])
Z([a,[[7],[3,'unclaimedStub']],[3,'张待领取']])
Z([[7],[3,'stubList']])
Z([3,'index'])
Z([3,'stub'])
Z([a,[3,'margin-right: '],[[2,'?:'],[[2,'==='],[[2,'%'],[[2,'?:'],[[2,'>'],[[7],[3,'unclaimedStub']],[1,0]],[[2,'+'],[[7],[3,'index']],[1,2]],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,3]],[1,0]],[1,0],[1,'20rpx']]])
Z(z[4])
Z([3,'stub-img scroll-view-stats'])
Z([[7],[3,'index']])
Z(z[34])
Z([[9],[[9],[[8],'movie_id',[[6],[[7],[3,'item']],[3,'movieId']]],[[8],'type',[1,2]]],[[8],'index',[[2,'?:'],[[2,'>'],[[7],[3,'unclaimedStub']],[1,0]],[[2,'+'],[[7],[3,'index']],[1,1]],[[7],[3,'index']]]]])
Z(z[36])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'iconTxt']]],[[6],[[7],[3,'item']],[3,'isNew']]])
Z([3,'new-tag'])
Z([3,'NEW'])
Z([[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'iconTxt']])
Z([3,'gift-tag'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'iconTxt']]])
Z([[7],[3,'hasMore']])
Z([3,'more-masker'])
Z([3,'getMore'])
Z([3,'more'])
Z([3,'查看更多'])
Z([3,'more-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/54bd1b07a15eb3d42cf5ac153e68180c.png'])
Z([3,'no-stub'])
Z([3,'暂未获得数字票根'])
Z([3,'activity-wrapper'])
Z([3,'title'])
Z([3,'领取数字票根'])
Z([3,'desc'])
Z([3,'以下影片正参与购票领数字票根活动，快来试试吧'])
Z([3,'activity-list'])
Z([[2,'>'],[[6],[[7],[3,'activityList']],[3,'length']],[1,0]])
Z([[7],[3,'activityList']])
Z(z[44])
Z([3,'jumpToActivity'])
Z([3,'activity scroll-view-stats'])
Z(z[49])
Z([3,'b_movie_oak1byl9_mc'])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'item']],[3,'movieId']]],[[8],'custom',[[9],[[8],'activity_id',[[6],[[7],[3,'item']],[3,'activityId']]],[[8],'activity_name',[[6],[[7],[3,'item']],[3,'activityName']]]]]])
Z([3,'b_movie_oak1byl9_mv'])
Z([3,'activity-content'])
Z(z[11])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'movieUrl']])
Z([3,'activity-info'])
Z([3,'movie-name'])
Z([a,[[6],[[7],[3,'item']],[3,'movieName']]])
Z([3,'movie-desc'])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([3,'score-num'])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z([3,'score-unit'])
Z([3,'分'])
Z([3,'猫眼购票评分'])
Z([a,[[6],[[7],[3,'item']],[3,'movieWishNum']],[3,' 想看']])
Z([3,'activity-btn'])
Z([3,'参加活动'])
Z([3,'no-activity'])
Z([3,'no-content-title'])
Z([3,'敬请期待'])
Z([3,'no-content-desc'])
Z([3,'暂无可参与活动'])
Z([3,'placeholder'])
Z([3,'initData'])
Z([1,1])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_1=true;
var x=['./pages/ticketStub/list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_1_1()
var oLE=e_[x[0]].j
var xME=_v()
_(r,xME)
if(_oz(z,0,e,s,gg)){xME.wxVkey=1
var oNE=_n('view')
_rz(z,oNE,'class',1,e,s,gg)
var fOE=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oNE,fOE)
var cPE=_mz(z,'image',['bindtap',4,'class',1,'data-index',2,'data-tag',3,'data-view_bid',4,'src',5],[],e,s,gg)
_(oNE,cPE)
var hQE=_n('view')
_rz(z,hQE,'class',10,e,s,gg)
var oRE=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(hQE,oRE)
var cSE=_n('view')
_rz(z,cSE,'class',13,e,s,gg)
var oTE=_n('text')
_rz(z,oTE,'class',14,e,s,gg)
var lUE=_oz(z,15,e,s,gg)
_(oTE,lUE)
_(cSE,oTE)
var aVE=_n('text')
_rz(z,aVE,'class',16,e,s,gg)
var tWE=_oz(z,17,e,s,gg)
_(aVE,tWE)
_(cSE,aVE)
_(hQE,cSE)
var eXE=_n('view')
_rz(z,eXE,'class',18,e,s,gg)
var bYE=_mz(z,'view',['catchtap',19,'class',1,'data-view_bid',2],[],e,s,gg)
var x1E=_oz(z,22,e,s,gg)
_(bYE,x1E)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,23,e,s,gg)){oZE.wxVkey=1
var o2E=_n('view')
_rz(z,o2E,'class',24,e,s,gg)
_(oZE,o2E)
}
oZE.wxXCkey=1
_(eXE,bYE)
var f3E=_mz(z,'view',['catchtap',25,'class',1,'data-view_bid',2],[],e,s,gg)
var c4E=_oz(z,28,e,s,gg)
_(f3E,c4E)
_(eXE,f3E)
_(hQE,eXE)
_(oNE,hQE)
var h5E=_n('view')
_rz(z,h5E,'class',29,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,30,e,s,gg)){o6E.wxVkey=1
var c7E=_v()
_(o6E,c7E)
if(_oz(z,31,e,s,gg)){c7E.wxVkey=1
var l9E=_mz(z,'view',['bindtap',32,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4],[],e,s,gg)
var a0E=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
_(l9E,a0E)
var tAF=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(l9E,tAF)
var eBF=_n('view')
_rz(z,eBF,'class',41,e,s,gg)
var bCF=_oz(z,42,e,s,gg)
_(eBF,bCF)
_(l9E,eBF)
_(c7E,l9E)
}
var oDF=_v()
_(o6E,oDF)
var xEF=function(fGF,oFF,cHF,gg){
var oJF=_mz(z,'view',['class',45,'style',1],[],fGF,oFF,gg)
var lMF=_mz(z,'image',['bindtap',47,'class',1,'data-index',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'mode',6,'src',7],[],fGF,oFF,gg)
_(oJF,lMF)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,55,fGF,oFF,gg)){cKF.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',56,fGF,oFF,gg)
var tOF=_oz(z,57,fGF,oFF,gg)
_(aNF,tOF)
_(cKF,aNF)
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,58,fGF,oFF,gg)){oLF.wxVkey=1
var ePF=_n('view')
_rz(z,ePF,'class',59,fGF,oFF,gg)
var bQF=_oz(z,60,fGF,oFF,gg)
_(ePF,bQF)
_(oLF,ePF)
}
cKF.wxXCkey=1
oLF.wxXCkey=1
_(cHF,oJF)
return cHF
}
oDF.wxXCkey=2
_2z(z,43,xEF,e,s,gg,oDF,'item','index','index')
var o8E=_v()
_(o6E,o8E)
if(_oz(z,61,e,s,gg)){o8E.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',62,e,s,gg)
_(o8E,oRF)
var xSF=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
var oTF=_oz(z,65,e,s,gg)
_(xSF,oTF)
var fUF=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(xSF,fUF)
_(o8E,xSF)
}
c7E.wxXCkey=1
o8E.wxXCkey=1
}
else{o6E.wxVkey=2
var cVF=_n('view')
_rz(z,cVF,'class',68,e,s,gg)
var hWF=_oz(z,69,e,s,gg)
_(cVF,hWF)
_(o6E,cVF)
}
o6E.wxXCkey=1
_(oNE,h5E)
var oXF=_n('view')
_rz(z,oXF,'class',70,e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'class',71,e,s,gg)
var oZF=_oz(z,72,e,s,gg)
_(cYF,oZF)
_(oXF,cYF)
var l1F=_n('view')
_rz(z,l1F,'class',73,e,s,gg)
var a2F=_oz(z,74,e,s,gg)
_(l1F,a2F)
_(oXF,l1F)
var t3F=_n('view')
_rz(z,t3F,'class',75,e,s,gg)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,76,e,s,gg)){e4F.wxVkey=1
var b5F=_v()
_(e4F,b5F)
var o6F=function(o8F,x7F,f9F,gg){
var hAG=_mz(z,'view',['bindtap',79,'class',1,'data-index',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],o8F,x7F,gg)
var oBG=_n('view')
_rz(z,oBG,'class',85,o8F,x7F,gg)
var cCG=_mz(z,'image',['class',86,'mode',1,'src',2],[],o8F,x7F,gg)
_(oBG,cCG)
var oDG=_n('view')
_rz(z,oDG,'class',89,o8F,x7F,gg)
var lEG=_n('view')
_rz(z,lEG,'class',90,o8F,x7F,gg)
var aFG=_oz(z,91,o8F,x7F,gg)
_(lEG,aFG)
_(oDG,lEG)
var tGG=_n('view')
_rz(z,tGG,'class',92,o8F,x7F,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,93,o8F,x7F,gg)){eHG.wxVkey=1
var bIG=_n('text')
_rz(z,bIG,'class',94,o8F,x7F,gg)
var oJG=_oz(z,95,o8F,x7F,gg)
_(bIG,oJG)
_(eHG,bIG)
var xKG=_n('text')
_rz(z,xKG,'class',96,o8F,x7F,gg)
var oLG=_oz(z,97,o8F,x7F,gg)
_(xKG,oLG)
_(eHG,xKG)
var fMG=_n('text')
var cNG=_oz(z,98,o8F,x7F,gg)
_(fMG,cNG)
_(eHG,fMG)
}
else{eHG.wxVkey=2
var hOG=_n('text')
var oPG=_oz(z,99,o8F,x7F,gg)
_(hOG,oPG)
_(eHG,hOG)
}
eHG.wxXCkey=1
_(oDG,tGG)
_(oBG,oDG)
_(hAG,oBG)
var cQG=_n('view')
_rz(z,cQG,'class',100,o8F,x7F,gg)
var oRG=_oz(z,101,o8F,x7F,gg)
_(cQG,oRG)
_(hAG,cQG)
_(f9F,hAG)
return f9F
}
b5F.wxXCkey=2
_2z(z,77,o6F,e,s,gg,b5F,'item','index','index')
}
else{e4F.wxVkey=2
var lSG=_n('view')
_rz(z,lSG,'class',102,e,s,gg)
var aTG=_n('text')
_rz(z,aTG,'class',103,e,s,gg)
var tUG=_oz(z,104,e,s,gg)
_(aTG,tUG)
_(lSG,aTG)
var eVG=_n('text')
_rz(z,eVG,'class',105,e,s,gg)
var bWG=_oz(z,106,e,s,gg)
_(eVG,bWG)
_(lSG,eVG)
_(e4F,lSG)
}
e4F.wxXCkey=1
_(oXF,t3F)
var oXG=_n('view')
_rz(z,oXG,'class',107,e,s,gg)
_(oXF,oXG)
_(oNE,oXF)
_(xME,oNE)
}
else{xME.wxVkey=2
var xYG=_mz(z,'exception',['bindrefresh',108,'type',1,'visible',2],[],e,s,gg)
_(xME,xYG)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xME.wxXCkey=1
xME.wxXCkey=3
oLE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/list.wxml'] = [$gwx49_XC_1, './pages/ticketStub/list.wxml'];else __wxAppCode__['pages/ticketStub/list.wxml'] = $gwx49_XC_1( './pages/ticketStub/list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketStub/list.wxss'] = setCssToHead(["body{background-color:#05070f;width:100%}\n.",[1],"wrapper{min-height:100vh;width:100%}\n.",[1],"wrapper .",[1],"head-img{display:block;height:",[0,410],";width:100%}\n.",[1],"wrapper .",[1],"print-entry-img{display:block;height:",[0,136],";left:50%;position:absolute;top:",[0,212],";-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"wrapper .",[1],"user-info{background-image:linear-gradient(180deg,rgba(190,216,255,.1),hsla(0,0%,100%,.008));border-radius:",[0,24]," ",[0,24]," 0 0;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,236],";padding-top:",[0,32],";position:relative;width:100%}\n.",[1],"wrapper .",[1],"user-info .",[1],"avatar{border-radius:50%;display:block;height:",[0,72],";margin:0 ",[0,26]," 0 ",[0,32],";width:",[0,72],"}\n.",[1],"wrapper .",[1],"user-info .",[1],"content{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;width:34vw}\n.",[1],"wrapper .",[1],"user-info .",[1],"content .",[1],"name{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,36],";margin-bottom:",[0,2],";max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"user-info .",[1],"content .",[1],"info{font-size:",[0,24],";opacity:.7}\n.",[1],"wrapper .",[1],"user-info .",[1],"content .",[1],"info,.",[1],"wrapper .",[1],"user-info .",[1],"order{color:#fff;font-family:PingFangSC-Regular;font-weight:400;letter-spacing:0}\n.",[1],"wrapper .",[1],"user-info .",[1],"order{-webkit-align-items:center;align-items:center;font-size:",[0,26],";line-height:",[0,34],";position:relative;top:",[0,20],"}\n.",[1],"wrapper .",[1],"user-info .",[1],"order-arrow{display:block;height:",[0,24],";-webkit-transform:rotate(-90deg);transform:rotate(-90deg);width:",[0,24],"}\n.",[1],"wrapper .",[1],"entry{display:-webkit-flex;display:flex;margin-right:",[0,32],";position:relative}\n.",[1],"wrapper .",[1],"entry .",[1],"record{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,34],";margin-right:",[0,44],";position:relative;top:",[0,20],"}\n.",[1],"wrapper .",[1],"entry .",[1],"record::after{background:hsla(0,0%,100%,.2);border-radius:",[0,2],";content:\x22|\x22;height:",[0,20],";position:absolute;right:",[0,-20],";width:",[0,2],"}\n.",[1],"wrapper .",[1],"entry .",[1],"record .",[1],"red-dot{background:#ff3c3c;border:",[0,2]," solid #0c0f28;border-radius:50%;height:",[0,12],";position:absolute;right:0;top:0;-webkit-transform:translate(50%,-50%);transform:translate(50%,-50%);width:",[0,12],"}\n.",[1],"wrapper .",[1],"entry .",[1],"entry-line{background:hsla(0,0%,100%,.2);border-radius:",[0,2],";margin:auto ",[0,18]," auto ",[0,20],";width:",[0,2],"}\n.",[1],"wrapper .",[1],"stub-list{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-top:",[0,-98],";padding:0 ",[0,30]," 0 ",[0,32],";position:relative}\n.",[1],"wrapper .",[1],"stub-list .",[1],"unclaimed-stub{height:",[0,406],";margin:0 ",[0,18]," ",[0,20]," 0;position:relative;width:",[0,218],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"unclaimed-stub .",[1],"unclaimed-cover{display:block;height:100%;width:100%}\n.",[1],"wrapper .",[1],"stub-list .",[1],"unclaimed-stub .",[1],"unclaimed-light{-webkit-animation:light 1s linear infinite;animation:light 1s linear infinite;display:block;height:calc(100% + ",[0,24],");left:",[0,-12],";position:absolute;top:",[0,-12],";width:calc(100% + ",[0,24],")}\n.",[1],"wrapper .",[1],"stub-list .",[1],"unclaimed-stub .",[1],"unclaimed-stub-num{background-image:linear-gradient(104deg,#3ed2d8,#448ecf);border-radius:",[0,6]," 0 ",[0,6]," 0;color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,30],";left:0;letter-spacing:0;line-height:",[0,28],";padding:0 ",[0,10],";position:absolute;text-align:center;top:0}\n@-webkit-keyframes light{0%{opacity:1}\n70%{opacity:.7}\n100%{opacity:1}\n}@keyframes light{0%{opacity:1}\n70%{opacity:.7}\n100%{opacity:1}\n}.",[1],"wrapper .",[1],"stub-list .",[1],"unclaimed-stub-prefix::before{background-image:url(https://obj.pipi.cn/festatic/common/image/188d52bef235d82145041fe73e22d064.png);background-position:0 100%;background-repeat:no-repeat;background-size:100%;content:\x22\x22;display:block;height:",[0,28],";left:",[0,-8],";position:absolute;top:",[0,-28],";width:",[0,230],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"stub{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,406],";-webkit-justify-content:center;justify-content:center;margin:0 ",[0,20]," ",[0,20]," 0;position:relative;width:",[0,216],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"stub .",[1],"stub-img{display:block;height:100%;width:100%}\n.",[1],"wrapper .",[1],"stub-list .",[1],"stub .",[1],"new-tag{background-image:linear-gradient(113deg,#27cdc3,#29df9e);font-weight:500;letter-spacing:0;width:",[0,68],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"stub .",[1],"gift-tag,.",[1],"wrapper .",[1],"stub-list .",[1],"stub .",[1],"new-tag{border-radius:",[0,6]," 0 ",[0,6]," 0;color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";height:",[0,30],";left:0;line-height:",[0,30],";position:absolute;text-align:center;top:0}\n.",[1],"wrapper .",[1],"stub-list .",[1],"stub .",[1],"gift-tag{background:rgba(0,0,0,.5);padding:0 ",[0,10],";width:-webkit-fit-content;width:fit-content}\n.",[1],"wrapper .",[1],"stub-list .",[1],"more-masker{background-image:linear-gradient(180deg,rgba(2,7,30,0),#01030d 82%);bottom:",[0,-10],";height:",[0,292],";left:0;pointer-events:none;position:absolute;width:100%}\n.",[1],"wrapper .",[1],"stub-list .",[1],"more{-webkit-align-items:center;align-items:center;bottom:0;color:#cce3ff;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,60],";-webkit-justify-content:center;justify-content:center;left:0;letter-spacing:",[0,6],";margin-bottom:",[0,10],";margin-left:",[0,300],";position:absolute;width:",[0,180],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"more .",[1],"more-icon{display:block;height:",[0,24],";width:",[0,24],"}\n.",[1],"wrapper .",[1],"stub-list .",[1],"no-stub{background-color:hsla(0,0%,100%,.08);border-radius:",[0,24],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,94],";letter-spacing:0;line-height:",[0,94],";margin:",[0,4]," auto ",[0,20],";opacity:.7;text-align:center;width:",[0,680],"}\n.",[1],"wrapper .",[1],"activity-wrapper{margin-top:",[0,28],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"title{-webkit-align-items:center;align-items:center;color:#cce3ff;display:-webkit-flex;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;-webkit-justify-content:center;justify-content:center;letter-spacing:0;line-height:",[0,48],";margin-bottom:",[0,12],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"title::before{background-image:url(https://obj.pipi.cn/festatic/common/image/986a89dc0f04667662ed3cf64e4e94dd.png);margin-right:",[0,10],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"title::after,.",[1],"wrapper .",[1],"activity-wrapper .",[1],"title::before{background-repeat:no-repeat;background-size:100% 100%;content:\x22\x22;display:block;height:",[0,22],";width:",[0,22],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"title::after{background-image:url(https://obj.pipi.cn/festatic/common/image/82e0543f8eb75e08c2f95d7dc49a4d3c.png);margin-left:",[0,10],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"desc{color:#cce3ff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,36],";margin-bottom:",[0,30],";opacity:.7;text-align:center}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity{-webkit-align-items:center;align-items:center;background-color:hsla(0,0%,100%,.08);border-radius:",[0,24],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:0 auto ",[0,20],";padding:",[0,16]," ",[0,20]," ",[0,16]," ",[0,16],";width:",[0,690],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-content{display:-webkit-flex;display:flex;width:calc(100% - ",[0,145],")}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-content .",[1],"avatar{border-radius:",[0,8],";box-shadow:0 ",[0,2]," ",[0,12]," 0 rgba(0,0,0,.12);display:block;height:",[0,120],";margin-right:",[0,20],";width:",[0,84],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;width:calc(100% - ",[0,104],")}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-info .",[1],"movie-name{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,42],";letter-spacing:0;line-height:",[0,42],";margin-bottom:",[0,14],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-info .",[1],"movie-desc{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";opacity:.7}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-info .",[1],"score-num{color:#faaf00;font-family:MaoYanHeiTi-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-info .",[1],"score-unit{color:#faaf00;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-btn{background-color:#15161c;border-radius:",[0,200],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,56],";line-height:",[0,56],";pointer-events:none;position:relative;text-align:center;width:",[0,140],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"activity-btn::after{border:",[0,2]," solid hsla(0,0%,91%,.51);border-radius:",[0,400],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"no-activity{-webkit-align-items:center;align-items:center;background-color:hsla(0,0%,100%,.08);border-radius:",[0,24],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,184],";-webkit-justify-content:center;justify-content:center;margin:",[0,4]," auto;width:",[0,680],"}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"no-activity .",[1],"no-content-title{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,42],";letter-spacing:0;line-height:",[0,42],";margin-bottom:",[0,10],";opacity:.9}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"activity-list .",[1],"no-activity .",[1],"no-content-desc{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";opacity:.7}\n.",[1],"wrapper .",[1],"activity-wrapper .",[1],"placeholder{height:",[0,80],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/ticketStub/list.wxss:1:1)",{path:"./pages/ticketStub/list.wxss"});
}$gwx49_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_2 || [];
function gz$gwx49_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_2=true;
var x=['./pages/ticketStub/pay/wxpay.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_2_1()
var f1G=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
f1G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = [$gwx49_XC_2, './pages/ticketStub/pay/wxpay.wxml'];else __wxAppCode__['pages/ticketStub/pay/wxpay.wxml'] = $gwx49_XC_2( './pages/ticketStub/pay/wxpay.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketStub/pay/wxpay.wxss'] = setCssToHead([],undefined,{path:"./pages/ticketStub/pay/wxpay.wxss"});
}$gwx49_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_3 || [];
function gz$gwx49_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[7],[3,'sharedUrl']])
Z([3,'hideLoading'])
Z(z[2])
Z([3,'share-img'])
Z([3,'widthFix'])
Z(z[1])
Z([[7],[3,'localImg']])
Z([3,'save-btn-wrapper'])
Z([3,'saveShareImg'])
Z([3,'save-btn'])
Z([3,'保存到本地'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_3=true;
var x=['./pages/ticketStub/share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_3_1()
var h3G=e_[x[0]].j
var o4G=_n('view')
_rz(z,o4G,'class',0,e,s,gg)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,1,e,s,gg)){c5G.wxVkey=1
var l7G=_mz(z,'image',['showMenuByLongpress',-1,'binderror',2,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(c5G,l7G)
}
var o6G=_v()
_(o4G,o6G)
if(_oz(z,7,e,s,gg)){o6G.wxVkey=1
var a8G=_n('view')
_rz(z,a8G,'class',8,e,s,gg)
var t9G=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var e0G=_oz(z,11,e,s,gg)
_(t9G,e0G)
_(a8G,t9G)
_(o6G,a8G)
}
c5G.wxXCkey=1
o6G.wxXCkey=1
_(r,o4G)
_ic(x[1],e_,x[0],e,s,r,gg);
h3G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/share.wxml'] = [$gwx49_XC_3, './pages/ticketStub/share.wxml'];else __wxAppCode__['pages/ticketStub/share.wxml'] = $gwx49_XC_3( './pages/ticketStub/share.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketStub/share.wxss'] = setCssToHead(["body{background-color:#05070f;width:100%}\n.",[1],"wrapper{min-height:100vh;padding-bottom:max(",[0,30],",env(safe-area-inset-bottom));width:100%}\n.",[1],"wrapper .",[1],"share-img{margin:",[0,64]," ",[0,60]," ",[0,150],";width:",[0,630],"}\n.",[1],"wrapper .",[1],"save-btn-wrapper{background-color:#f5f5f5;bottom:0;left:0;padding-bottom:max(",[0,30],",env(safe-area-inset-bottom));position:fixed;z-index:10}\n.",[1],"wrapper .",[1],"save-btn-wrapper .",[1],"save-btn{background-color:#fff;border-radius:",[0,44],";color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,88],";letter-spacing:0;line-height:",[0,88],";margin:",[0,12]," ",[0,30],";text-align:center;width:",[0,690],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/ticketStub/share.wxss:1:1)",{path:"./pages/ticketStub/share.wxss"});
}$gwx49_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_4 || [];
function gz$gwx49_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stub-wrapper'])
Z([a,[3,'pointer-events: '],[[2,'?:'],[[7],[3,'isShowBlindBoxModal']],[1,'none'],[1,'auto']]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'stubList']],[[2,'>'],[[6],[[7],[3,'stubList']],[3,'length']],[1,0]]],[[7],[3,'guestImageUrl']]])
Z([3,'rarity-stub'])
Z([a,[3,'opacity: '],[[2,'?:'],[[7],[3,'isRarityStub']],[1,1],[1,0]],[3,'; transition: opacity 500ms; top: '],[[2,'-'],[[2,'?:'],[[7],[3,'claimedMode']],[1,188],[1,260]],[[2,'*'],[1,80],[[7],[3,'ratio']]]],[3,'rpx']])
Z([3,'rarity-stub-img'])
Z([3,'widthFix'])
Z([3,'https://obj.pipi.cn/festatic/common/image/cf07bcc9c99fb58a0caa2f31014f9d96.png'])
Z([a,[3,'width: '],[[2,'*'],[1,614],[[7],[3,'ratio']]],z[4][5]])
Z([[2,'!'],[[7],[3,'claimedMode']]])
Z([3,'stub-title'])
Z([a,[3,'您获得了'],[[6],[[7],[3,'stubList']],[3,'length']],[3,'张数字票根']])
Z([[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieName']])
Z([3,'movie-name-wrapper'])
Z([3,'movie-name'])
Z([a,[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieName']]])
Z([3,'movie-name-placeholder'])
Z([[7],[3,'showFirstGuide']])
Z([3,'noop'])
Z([3,'stub-guide-masker'])
Z(z[17])
Z(z[18])
Z([3,'stub-card-wrapper'])
Z([3,'firstOpenCard'])
Z([[7],[3,'current']])
Z([a,z[8][1],[[7],[3,'cardWidth']],[3,'rpx; height: '],[[7],[3,'cardHeight']],z[4][5]])
Z([[2,'||'],[[7],[3,'showFirstGuide']],[[2,'&&'],[[7],[3,'firstLoadImage']],[[7],[3,'showNextGuide']]]])
Z([3,'stub-guide-wrapper'])
Z([a,[3,'top: '],[[2,'*'],[1,856],[[7],[3,'ratio']]],z[4][5]])
Z([3,'stub-guide'])
Z(z[17])
Z([3,'guide-img'])
Z([3,'https://obj.pipi.cn/festatic/common/image/e56490825d90d26b1bc912557a88dc2e.gif'])
Z([3,'guide-text'])
Z([3,'点击卡片揭晓票根'])
Z(z[31])
Z([3,'https://obj.pipi.cn/festatic/common/image/4cc6258f40855e8153e062166d75b656.gif'])
Z(z[33])
Z([3,'横滑查看更多票根'])
Z([[2,'&&'],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'imageHasLoad']]]],[[7],[3,'isShowMutedBtn']]])
Z([3,'controlMuted'])
Z([3,'audio-control-wrapper'])
Z([3,'audio-control-btn'])
Z([[2,'?:'],[[7],[3,'isMuted']],[1,'https://p0.pipi.cn/rock/prod/common/image/67455ceb1033db698ea4256d7bb7f110.png?imageMogr2/thumbnail/2500x2500%3E'],[1,'https://p0.pipi.cn/rock/prod/common/image/8b05bb3018f111f2abb7ca482ee8e941.png?imageMogr2/thumbnail/2500x2500%3E']])
Z([[2,'!'],[[7],[3,'guestImageUrl']]])
Z([3,'swiperChange'])
Z([3,'stub-swiper'])
Z(z[24])
Z([a,[[2,'/'],[1,130],[[7],[3,'ratio']]],z[4][5]])
Z([a,z[48][1],z[4][5]])
Z([a,[3,'height: '],z[25][4],[3,'rpx; padding-top: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'194rpx'],[1,'56rpx']],[3,'; padding-bottom: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'104rpx'],[1,'36rpx']]])
Z([[7],[3,'stubList']])
Z([3,'index'])
Z([a,[3,'swiper-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageHasLoad']],[1,'dynamic-scale'],[1,'']]])
Z([a,z[8][1],z[25][2],[3,'rpx; transform: scale('],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[[2,'!'],[[7],[3,'initRenderSwiper']]]],[1,1],[1,0.8]],[3,'); transition: transform 500ms']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'imgOnError'])
Z([3,'imgOnLoad'])
Z([3,'stub-img'])
Z([[7],[3,'index']])
Z(z[6])
Z(z[55])
Z([a,[3,'position: absolute; width: '],z[25][2],z[25][3],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'imageUrl']],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'isGifUrl']],[[6],[[7],[3,'item']],[3,'videoLoadedMeta']]],[[6],[[7],[3,'item']],[3,'audioBgImage']]]],[[2,'+'],[[2,'*'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'specialShow']],[1,593],[1,635]],[[7],[3,'ratio']]],[1,'rpx']],[1,0]],[3,'; left: 0; top: '],[[2,'*'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'specialShow']],[1,18],[1,16]],[[7],[3,'ratio']]],[3,'rpx; display: flex; justify-content: center']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'stubBgType']],[1,0]],[[6],[[7],[3,'item']],[3,'isGifUrl']]])
Z([[6],[[7],[3,'item']],[3,'stubBgImage']])
Z([a,z[8][1],[[2,'*'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'specialShow']],[1,413],[1,439]],[[7],[3,'ratio']]],[3,'rpx; height: 100%; border-radius: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'specialShow']],[1,0],[[2,'*'],[1,4],[[7],[3,'ratio']]]],z[4][5]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'stubBgType']],[1,1]]],[[6],[[7],[3,'item']],[3,'stubBgVideo']]],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[7],[3,'item']],[3,'hasOpenEnd']]]]])
Z([3,'videoLoadedMeta'])
Z([1,false])
Z(z[59])
Z(z[68])
Z([[2,'||'],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'audioType']],[1,1]],[[7],[3,'isMuted']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'imageUrl']]]])
Z([3,'fill'])
Z([[6],[[7],[3,'item']],[3,'stubBgVideoCover']])
Z([[6],[[7],[3,'item']],[3,'stubBgVideo']])
Z([a,z[8][1],z[65][2],z[65][3],z[65][4],z[4][5]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[[6],[[7],[3,'item']],[3,'imageUrl']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'stubBgType']],[1,2]]],[[6],[[7],[3,'item']],[3,'stubBgAudio']]],[[6],[[7],[3,'item']],[3,'audioBgImage']]],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[7],[3,'item']],[3,'hasOpenEnd']]]]])
Z([3,'audio-wrapper'])
Z([a,z[8][1],[[2,'*'],[1,439],[[7],[3,'ratio']]],z[4][5]])
Z([[6],[[7],[3,'item']],[3,'showAudio']])
Z([3,'audio-bg-wrapper'])
Z([3,'audio-bg-img'])
Z([[6],[[7],[3,'item']],[3,'audioBgImage']])
Z([a,z[8][1],[[2,'*'],[[2,'*'],[1,439],[1,1.55]],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[[2,'*'],[1,439],[1,1.55]],[[7],[3,'ratio']]],z[4][5]])
Z([3,'handleAudioPlay'])
Z([3,'play-btn'])
Z([3,'play-btn-icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/da7d298440160c2dd70f1f270d5f9dac.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'重新播放'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[7],[3,'claimedMode']],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[6],[[7],[3,'item']],[3,'imageHasLoad']]]],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]],[[6],[[7],[3,'item']],[3,'supportCustomTicket']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStubImageType']],[1,1]]])
Z([3,'handleCustom'])
Z([3,'custom-entry'])
Z([a,z[8][1],[[2,'*'],[1,226],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[1,54],[[7],[3,'ratio']]],[3,'rpx; border-radius: '],[[2,'*'],[1,12],[[7],[3,'ratio']]],[3,'rpx 0 '],[[2,'*'],[1,12],[[7],[3,'ratio']]],[3,'rpx 0']])
Z([3,'prefix-img'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/46fdb91d74d6f60171575248abc31aa1.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([a,z[8][1],[[2,'*'],[1,28],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[1,27],[[7],[3,'ratio']]],[3,'rpx; margin-right: '],[[2,'*'],[1,7],[[7],[3,'ratio']]],z[4][5]])
Z([3,'定制专属票根'])
Z([3,'suffix-img'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/162109969dc053b234f0bc210ff1160f.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([a,z[8][1],[[2,'*'],[1,5],[[7],[3,'ratio']]],z[25][3],z[92][6],[3,'rpx; margin-left: '],[[2,'*'],[1,10],[[7],[3,'ratio']]],z[4][5]])
Z([3,'custom-entry-img'])
Z([[2,'?:'],[[7],[3,'isRarityStub']],[1,'https://obj.pipi.cn/festatic/common/image/768b4bf80ceaed96188125412987538e.png?imageMogr2/thumbnail/2500x2500%3E'],[1,'https://p0.pipi.cn/rock/prod/common/image/a7b43341d77a0d8a172759de4d2d58c5.png?imageMogr2/thumbnail/2500x2500%3E']])
Z([a,z[8][1],z[92][2],z[25][3],[[2,'*'],[1,56],[[7],[3,'ratio']]],z[4][5]])
Z([[7],[3,'showCustomGuide']])
Z([a,[3,'custom-guide-wrapper '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'claimedMode']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'hasOpenEnd']]]],[1,'custom-guide-animate'],[1,'']]])
Z([a,[3,'right: '],z[92][6],[3,'rpx; bottom: '],[[2,'*'],[1,60],[[7],[3,'ratio']]],z[4][5]])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/b62e87d7976385be08b584afc637ac9f.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([a,z[8][1],[[2,'*'],[1,300],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[1,105],[[7],[3,'ratio']]],z[4][5]])
Z([3,'closeCustomGuide'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/c69302c92ae27067db85b0a13ff5fe2b.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([a,[3,'position: absolute; z-index: 99; width: '],[[2,'*'],[1,36],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[1,36],[[7],[3,'ratio']]],[3,'rpx; top: '],[[2,'*'],[[2,'-'],[1,13]],[[7],[3,'ratio']]],[3,'rpx; right: '],[[2,'*'],[[2,'-'],[1,16]],[[7],[3,'ratio']]],z[4][5]])
Z(z[9])
Z([3,'stub-cover-wrapper'])
Z([a,z[8][1],[[2,'+'],[[7],[3,'cardWidth']],[1,50]],[3,'rpx; pointer-events: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageHasLoad']],[1,'none'],[1,'auto']]])
Z([3,'openCard'])
Z([3,'stub-cover scroll-view-stats'])
Z(z[59])
Z([3,'b_movie_9rwehbgn_mv'])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'orderId']],[[6],[[7],[3,'item']],[3,'seat']]])
Z([[8],'type',[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasTicketPreselection']],[1,1],[1,0]]])
Z([a,z[8][1],z[25][2],z[25][3],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageHasLoad']],[1,0],[1,'100%']],[3,'; background-size: 100% '],z[25][4],[3,'rpx; background-image: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'unclaimedStubCoverImage']],[[2,'+'],[[2,'+'],[1,'url('],[[6],[[7],[3,'item']],[3,'unclaimedStubCoverImage']]],[1,')']],[1,'']]])
Z([3,'animation-img'])
Z(z[6])
Z([3,'https://obj.pipi.cn/festatic/common/media/1679312699072-%E6%89%AB%E6%8F%8F%E5%88%87%E5%9B%BE%403x.png'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'imageHasLoad']]])
Z([3,'click-guide-img'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1679312075342-01%E6%9F%A5%E7%9C%8B%E7%A5%A8%E6%A0%B9%E4%BA%A4%E4%BA%92%E7%A4%BA%E6%84%8F%202.gif'])
Z([a,z[8][1],[[2,'*'],[1,104],[[7],[3,'ratio']]],z[25][3],[[2,'*'],[1,104],[[7],[3,'ratio']]],z[105][3],z[105][4],z[4][5]])
Z([a,z[50][1],z[25][4],[3,'rpx; padding-top: 194rpx; padding-bottom: 214rpx']])
Z([3,'guest-img-wrapper'])
Z([a,z[8][1],z[25][2],z[54][3],[[2,'?:'],[[2,'!'],[[7],[3,'initRenderSwiper']]],[1,1],[1,0.8]],z[54][5]])
Z([3,'guest-img'])
Z(z[6])
Z([[7],[3,'guestImageUrl']])
Z([[2,'||'],[[2,'||'],[[7],[3,'gifUrl']],[[7],[3,'videoUrl']]],[[2,'&&'],[[7],[3,'guestStubBgAudio']],[[7],[3,'guestAudioBgImage']]]])
Z([a,z[62][1],z[25][2],z[25][3],[[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'gifUrl']],[[7],[3,'guestVideoLoadedMeta']]],[[2,'&&'],[[7],[3,'guestStubBgAudio']],[[7],[3,'guestAudioBgImage']]]],[[2,'+'],[[2,'*'],[[2,'?:'],[[7],[3,'isSpecialStub']],[1,593],[1,634]],[[7],[3,'ratio']]],[1,'rpx']],[1,0]],z[62][5],[[2,'*'],[[2,'?:'],[[7],[3,'isSpecialStub']],[1,18],[1,16]],[[7],[3,'ratio']]],z[62][7]])
Z([[7],[3,'gifUrl']])
Z(z[136])
Z([a,z[8][1],[[2,'*'],[[2,'?:'],[[7],[3,'isSpecialStub']],[1,413],[1,439]],[[7],[3,'ratio']]],z[65][3],[[2,'?:'],[[7],[3,'isSpecialStub']],[1,0],[[2,'*'],[1,4],[[7],[3,'ratio']]]],z[4][5]])
Z([[7],[3,'videoUrl']])
Z([3,'guestVideoLoadedMeta'])
Z(z[68])
Z(z[68])
Z([[7],[3,'isMuted']])
Z(z[72])
Z(z[139])
Z([a,z[8][1],z[138][2],z[65][3],z[138][4],z[4][5]])
Z(z[77])
Z([a,z[8][1],z[78][2],z[4][5]])
Z([[7],[3,'guestShowAudio']])
Z(z[80])
Z(z[81])
Z([[7],[3,'guestAudioBgImage']])
Z([a,z[8][1],z[83][2],z[25][3],z[83][2],z[4][5]])
Z(z[84])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[88])
Z([[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'giftNickName']])
Z([3,'stub-gift-form'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'-104rpx'],[1,'-36rpx']],[3,'; height: '],[[2,'?:'],[[7],[3,'claimedMode']],[1,'120rpx'],[1,'54rpx']]])
Z([a,[3,'纪念票由 @'],[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'giftNickName']],[3,' 赠送']])
Z([[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'iconTxt']])
Z(z[160])
Z([a,z[161][1],z[161][2],z[161][3],z[161][4]])
Z([a,[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'iconTxt']]])
Z(z[44])
Z([3,'stub-indicator'])
Z([3,'current'])
Z([a,[[2,'+'],[[7],[3,'current']],[1,1]]])
Z([3,'divider'])
Z([3,'/'])
Z([3,'total'])
Z([a,z[11][2]])
Z(z[44])
Z([3,'stub-btn-wrapper'])
Z([3,'toDownloadStub'])
Z([3,'stub-btn scroll-view-stats'])
Z([3,'b_movie_6h05j1g7_mc'])
Z([[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]])
Z([3,'b_movie_xtte9jtk_mv'])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,0]]])
Z([3,'stub-btn-icon'])
Z([[6],[[7],[3,'BUTTON_ICON']],[3,'DOWNLOAD']])
Z([3,'下载'])
Z([3,'toShareStub'])
Z(z[178])
Z([3,'b_movie_i5zjvoti_mc'])
Z(z[180])
Z(z[181])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,1]]])
Z(z[183])
Z([[6],[[7],[3,'BUTTON_ICON']],[3,'SHARE']])
Z([3,'分享'])
Z([3,'toStubList'])
Z(z[178])
Z([3,'b_movie_2gg07y67_mc'])
Z(z[180])
Z(z[181])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,4]]])
Z(z[183])
Z([[6],[[7],[3,'BUTTON_ICON']],[3,'TICKET_HOLDER']])
Z([3,'票夹'])
Z([[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']])
Z([3,'toHandselHandle'])
Z([a,[3,'stub-btn scroll-view-stats '],[[2,'?:'],[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'isAllowGift']],[1,''],[1,'disabled-style']]])
Z([3,'b_movie_227wb66q_mc'])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'click_type',[[2,'?:'],[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'isAllowGift']],[1,1],[1,0]]]])
Z(z[181])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,3]]])
Z(z[183])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'isAllowGift']],[[6],[[7],[3,'BUTTON_ICON']],[3,'HANDSEL']],[[6],[[7],[3,'BUTTON_ICON']],[3,'HANDSEL_DISABLED']]])
Z([a,[[2,'||'],[[6],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'giftInfo']],[3,'buttonTxt']],[1,'赠送好友']]])
Z([3,'toPrintStubHandle'])
Z([a,z[206][1],[[2,'?:'],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrint']],[1,''],[1,'disabled-style']]])
Z([3,'b_movie_62nufcj2_mc'])
Z(z[180])
Z(z[181])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'movieId']]],[[8],'type',[1,2]]])
Z([[2,'&&'],[[7],[3,'isShowStubTip']],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrint']]])
Z([3,'hideStubTipHandle'])
Z([3,'stub-btn-tip'])
Z([3,'https://obj.pipi.cn/prevue/95e1e74ef7124a0575d01936775ee1bb.png'])
Z([[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrintCornerImage']])
Z([3,'stub-btn-new'])
Z([3,'heightFix'])
Z(z[224])
Z(z[183])
Z([[2,'?:'],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'ticketPrint']],[[6],[[7],[3,'BUTTON_ICON']],[3,'PRINT']],[[6],[[7],[3,'BUTTON_ICON']],[3,'PRINT_DISABLED']]])
Z([3,'实体票根'])
Z([3,'guest-stub-btn-wrapper'])
Z(z[195])
Z([3,'stub-btn'])
Z([3,'我也要领取数字票根'])
Z(z[183])
Z(z[6])
Z([3,'https://obj.pipi.cn/festatic/common/image/e3828d3a408da9a962a0fd7b5dc03f5f.png'])
Z([[7],[3,'temImageUrl']])
Z([3,'temImgOnLoad'])
Z([3,'tem-img'])
Z(z[238])
Z([[7],[3,'isShowCustomModal']])
Z([[8],'customTicketConfig',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'customTicketConfig']]])
Z([3,'customModal'])
Z([[7],[3,'isShowNickCustomModal']])
Z([[9],[[9],[[8],'customTicketConfig',[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'customTicketConfig']]],[[8],'userNickname',[[7],[3,'userNickname']]]],[[8],'companionNickname',[[7],[3,'companionNickname']]]])
Z([3,'customNickModal'])
Z([[7],[3,'isShowLabelCustomModal']])
Z(z[243])
Z([3,'customLabelModal'])
Z([[7],[3,'showError']])
Z([3,'initData'])
Z([1,1])
Z([1,true])
Z([[7],[3,'isShowBlindBoxModal']])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'stubList']],[[7],[3,'current']]],[3,'blindBoxData']]],[[8],'hideShowBlindBoxModal',[[7],[3,'hideShowBlindBoxModal']]]],[[8],'blindBoxSelectedId',[[7],[3,'blindBoxSelectedId']]]],[[8],'isShowBlindBoxRule',[[7],[3,'isShowBlindBoxRule']]]],[[8],'blindBoxAnimation',[[7],[3,'blindBoxAnimation']]]],[[8],'randomNumber1to3',[[7],[3,'randomNumber1to3']]]])
Z([3,'blindBox'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_4=true;
var x=['./pages/ticketStub/slide.wxml','template/_custom.wxml','template/_blind-box.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_4_1()
var oBH=e_[x[0]].i
var xCH=e_[x[0]].j
_ai(oBH,x[1],e_,x[0],1,1)
_ai(oBH,x[2],e_,x[0],1,38)
var fEH=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,2,e,s,gg)){cFH.wxVkey=1
var fSH=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cTH=_mz(z,'image',['class',5,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fSH,cTH)
_(cFH,fSH)
var aLH=_v()
_(cFH,aLH)
if(_oz(z,9,e,s,gg)){aLH.wxVkey=1
var lYH=_n('view')
_rz(z,lYH,'class',10,e,s,gg)
var aZH=_oz(z,11,e,s,gg)
_(lYH,aZH)
_(aLH,lYH)
var hUH=_v()
_(aLH,hUH)
if(_oz(z,12,e,s,gg)){hUH.wxVkey=1
var t1H=_n('view')
_rz(z,t1H,'class',13,e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',14,e,s,gg)
var b3H=_oz(z,15,e,s,gg)
_(e2H,b3H)
_(t1H,e2H)
_(hUH,t1H)
}
else{hUH.wxVkey=2
var o4H=_n('view')
_rz(z,o4H,'class',16,e,s,gg)
_(hUH,o4H)
}
var oVH=_v()
_(aLH,oVH)
if(_oz(z,17,e,s,gg)){oVH.wxVkey=1
var x5H=_mz(z,'view',['catchtouchmove',18,'class',1],[],e,s,gg)
_(oVH,x5H)
}
var cWH=_v()
_(aLH,cWH)
if(_oz(z,20,e,s,gg)){cWH.wxVkey=1
var o6H=_mz(z,'view',['catchtouchmove',21,'class',1],[],e,s,gg)
var f7H=_mz(z,'view',['bindtap',23,'data-index',1,'style',2],[],e,s,gg)
_(o6H,f7H)
_(cWH,o6H)
}
var oXH=_v()
_(aLH,oXH)
if(_oz(z,26,e,s,gg)){oXH.wxVkey=1
var c8H=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var h9H=_n('view')
_rz(z,h9H,'class',29,e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,30,e,s,gg)){o0H.wxVkey=1
var cAI=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(o0H,cAI)
var oBI=_n('view')
_rz(z,oBI,'class',33,e,s,gg)
var lCI=_oz(z,34,e,s,gg)
_(oBI,lCI)
_(o0H,oBI)
}
else{o0H.wxVkey=2
var aDI=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(o0H,aDI)
var tEI=_n('view')
_rz(z,tEI,'class',37,e,s,gg)
var eFI=_oz(z,38,e,s,gg)
_(tEI,eFI)
_(o0H,tEI)
}
o0H.wxXCkey=1
_(c8H,h9H)
_(oXH,c8H)
}
hUH.wxXCkey=1
oVH.wxXCkey=1
cWH.wxXCkey=1
oXH.wxXCkey=1
}
var tMH=_v()
_(cFH,tMH)
if(_oz(z,39,e,s,gg)){tMH.wxVkey=1
var bGI=_mz(z,'view',['bindtap',40,'class',1],[],e,s,gg)
var oHI=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(bGI,oHI)
_(tMH,bGI)
}
var eNH=_v()
_(cFH,eNH)
if(_oz(z,44,e,s,gg)){eNH.wxVkey=1
var xII=_mz(z,'swiper',['bindchange',45,'class',1,'current',2,'nextMargin',3,'previousMargin',4,'style',5],[],e,s,gg)
var oJI=_v()
_(xII,oJI)
var fKI=function(hMI,cLI,oNI,gg){
var oPI=_n('swiper-item')
var lQI=_mz(z,'view',['class',53,'style',1],[],hMI,cLI,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,55,hMI,cLI,gg)){aRI.wxVkey=1
var bUI=_mz(z,'image',['binderror',56,'bindload',1,'class',2,'data-index',3,'mode',4,'src',5],[],hMI,cLI,gg)
_(aRI,bUI)
}
var oVI=_n('view')
_rz(z,oVI,'style',62,hMI,cLI,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,63,hMI,cLI,gg)){xWI.wxVkey=1
var oXI=_mz(z,'image',['src',64,'style',1],[],hMI,cLI,gg)
_(xWI,oXI)
}
else if(_oz(z,66,hMI,cLI,gg)){xWI.wxVkey=2
var fYI=_mz(z,'video',['autoplay',-1,'loop',-1,'bindloadedmetadata',67,'controls',1,'data-index',2,'enableProgressGesture',3,'muted',4,'objectFit',5,'poster',6,'src',7,'style',8],[],hMI,cLI,gg)
_(xWI,fYI)
}
else if(_oz(z,76,hMI,cLI,gg)){xWI.wxVkey=3
var cZI=_mz(z,'view',['class',77,'style',1],[],hMI,cLI,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,79,hMI,cLI,gg)){h1I.wxVkey=1
var o2I=_n('view')
_rz(z,o2I,'class',80,hMI,cLI,gg)
var c3I=_mz(z,'image',['class',81,'src',1,'style',2],[],hMI,cLI,gg)
_(o2I,c3I)
_(h1I,o2I)
}
else{h1I.wxVkey=2
var o4I=_mz(z,'view',['bindtap',84,'class',1],[],hMI,cLI,gg)
var l5I=_mz(z,'image',['class',86,'src',1],[],hMI,cLI,gg)
_(o4I,l5I)
var a6I=_oz(z,88,hMI,cLI,gg)
_(o4I,a6I)
_(h1I,o4I)
}
h1I.wxXCkey=1
_(xWI,cZI)
}
xWI.wxXCkey=1
_(lQI,oVI)
var tSI=_v()
_(lQI,tSI)
if(_oz(z,89,hMI,cLI,gg)){tSI.wxVkey=1
var e8I=_mz(z,'view',['bindtap',90,'class',1,'style',2],[],hMI,cLI,gg)
var b9I=_mz(z,'image',['class',93,'src',1,'style',2],[],hMI,cLI,gg)
_(e8I,b9I)
var o0I=_oz(z,96,hMI,cLI,gg)
_(e8I,o0I)
var xAJ=_mz(z,'image',['class',97,'src',1,'style',2],[],hMI,cLI,gg)
_(e8I,xAJ)
_(tSI,e8I)
var oBJ=_mz(z,'image',['class',100,'src',1,'style',2],[],hMI,cLI,gg)
_(tSI,oBJ)
var t7I=_v()
_(tSI,t7I)
if(_oz(z,103,hMI,cLI,gg)){t7I.wxVkey=1
var fCJ=_mz(z,'view',['class',104,'style',1],[],hMI,cLI,gg)
var cDJ=_mz(z,'image',['src',106,'style',1],[],hMI,cLI,gg)
_(fCJ,cDJ)
var hEJ=_mz(z,'image',['bindtap',108,'src',1,'style',2],[],hMI,cLI,gg)
_(fCJ,hEJ)
_(t7I,fCJ)
}
t7I.wxXCkey=1
}
var eTI=_v()
_(lQI,eTI)
if(_oz(z,111,hMI,cLI,gg)){eTI.wxVkey=1
var oFJ=_mz(z,'view',['class',112,'style',1],[],hMI,cLI,gg)
var oHJ=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',114,'class',1,'data-index',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5,'style',6],[],hMI,cLI,gg)
_(oFJ,oHJ)
var lIJ=_mz(z,'image',['class',121,'mode',1,'src',2],[],hMI,cLI,gg)
_(oFJ,lIJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,124,hMI,cLI,gg)){cGJ.wxVkey=1
var aJJ=_mz(z,'image',['class',125,'src',1,'style',2],[],hMI,cLI,gg)
_(cGJ,aJJ)
}
cGJ.wxXCkey=1
_(eTI,oFJ)
}
aRI.wxXCkey=1
tSI.wxXCkey=1
eTI.wxXCkey=1
_(oPI,lQI)
_(oNI,oPI)
return oNI
}
oJI.wxXCkey=2
_2z(z,51,fKI,e,s,gg,oJI,'item','index','index')
_(eNH,xII)
}
else{eNH.wxVkey=2
var tKJ=_n('view')
_rz(z,tKJ,'style',128,e,s,gg)
var eLJ=_mz(z,'view',['class',129,'style',1],[],e,s,gg)
var oNJ=_mz(z,'image',['class',131,'mode',1,'src',2],[],e,s,gg)
_(eLJ,oNJ)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,134,e,s,gg)){bMJ.wxVkey=1
var xOJ=_n('view')
_rz(z,xOJ,'style',135,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,136,e,s,gg)){oPJ.wxVkey=1
var fQJ=_mz(z,'image',['src',137,'style',1],[],e,s,gg)
_(oPJ,fQJ)
}
else if(_oz(z,139,e,s,gg)){oPJ.wxVkey=2
var cRJ=_mz(z,'video',['autoplay',-1,'loop',-1,'bindloadedmetadata',140,'controls',1,'enableProgressGesture',2,'muted',3,'objectFit',4,'src',5,'style',6],[],e,s,gg)
_(oPJ,cRJ)
}
else{oPJ.wxVkey=3
var hSJ=_mz(z,'view',['class',147,'style',1],[],e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,149,e,s,gg)){oTJ.wxVkey=1
var cUJ=_n('view')
_rz(z,cUJ,'class',150,e,s,gg)
var oVJ=_mz(z,'image',['class',151,'src',1,'style',2],[],e,s,gg)
_(cUJ,oVJ)
_(oTJ,cUJ)
}
else{oTJ.wxVkey=2
var lWJ=_mz(z,'view',['bindtap',154,'class',1],[],e,s,gg)
var aXJ=_mz(z,'image',['class',156,'src',1],[],e,s,gg)
_(lWJ,aXJ)
var tYJ=_oz(z,158,e,s,gg)
_(lWJ,tYJ)
_(oTJ,lWJ)
}
oTJ.wxXCkey=1
_(oPJ,hSJ)
}
oPJ.wxXCkey=1
_(bMJ,xOJ)
}
bMJ.wxXCkey=1
_(tKJ,eLJ)
_(eNH,tKJ)
}
var bOH=_v()
_(cFH,bOH)
if(_oz(z,159,e,s,gg)){bOH.wxVkey=1
var eZJ=_mz(z,'view',['class',160,'style',1],[],e,s,gg)
var b1J=_oz(z,162,e,s,gg)
_(eZJ,b1J)
_(bOH,eZJ)
}
var oPH=_v()
_(cFH,oPH)
if(_oz(z,163,e,s,gg)){oPH.wxVkey=1
var o2J=_mz(z,'view',['class',164,'style',1],[],e,s,gg)
var x3J=_oz(z,166,e,s,gg)
_(o2J,x3J)
_(oPH,o2J)
}
var xQH=_v()
_(cFH,xQH)
if(_oz(z,167,e,s,gg)){xQH.wxVkey=1
var o4J=_n('view')
_rz(z,o4J,'class',168,e,s,gg)
var f5J=_n('text')
_rz(z,f5J,'class',169,e,s,gg)
var c6J=_oz(z,170,e,s,gg)
_(f5J,c6J)
_(o4J,f5J)
var h7J=_n('text')
_rz(z,h7J,'class',171,e,s,gg)
var o8J=_oz(z,172,e,s,gg)
_(h7J,o8J)
_(o4J,h7J)
var c9J=_n('text')
_rz(z,c9J,'class',173,e,s,gg)
var o0J=_oz(z,174,e,s,gg)
_(c9J,o0J)
_(o4J,c9J)
_(xQH,o4J)
}
var oRH=_v()
_(cFH,oRH)
if(_oz(z,175,e,s,gg)){oRH.wxVkey=1
var lAK=_n('view')
_rz(z,lAK,'class',176,e,s,gg)
var tCK=_mz(z,'button',['bindtap',177,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var eDK=_mz(z,'image',['class',183,'src',1],[],e,s,gg)
_(tCK,eDK)
var bEK=_oz(z,185,e,s,gg)
_(tCK,bEK)
_(lAK,tCK)
var oFK=_mz(z,'button',['bindtap',186,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var xGK=_mz(z,'image',['class',192,'src',1],[],e,s,gg)
_(oFK,xGK)
var oHK=_oz(z,194,e,s,gg)
_(oFK,oHK)
_(lAK,oFK)
var fIK=_mz(z,'button',['bindtap',195,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var cJK=_mz(z,'image',['class',201,'src',1],[],e,s,gg)
_(fIK,cJK)
var hKK=_oz(z,203,e,s,gg)
_(fIK,hKK)
_(lAK,fIK)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,204,e,s,gg)){aBK.wxVkey=1
var oLK=_mz(z,'button',['bindtap',205,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var cMK=_mz(z,'image',['class',211,'src',1],[],e,s,gg)
_(oLK,cMK)
var oNK=_oz(z,213,e,s,gg)
_(oLK,oNK)
_(aBK,oLK)
}
var lOK=_mz(z,'button',['bindtap',214,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,220,e,s,gg)){aPK.wxVkey=1
var eRK=_mz(z,'image',['catchtap',221,'class',1,'src',2],[],e,s,gg)
_(aPK,eRK)
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,224,e,s,gg)){tQK.wxVkey=1
var bSK=_mz(z,'image',['class',225,'mode',1,'src',2],[],e,s,gg)
_(tQK,bSK)
}
var oTK=_mz(z,'image',['class',228,'src',1],[],e,s,gg)
_(lOK,oTK)
var xUK=_oz(z,230,e,s,gg)
_(lOK,xUK)
aPK.wxXCkey=1
tQK.wxXCkey=1
_(lAK,lOK)
aBK.wxXCkey=1
_(oRH,lAK)
}
else{oRH.wxVkey=2
var oVK=_n('view')
_rz(z,oVK,'class',231,e,s,gg)
var fWK=_mz(z,'button',['bindtap',232,'class',1],[],e,s,gg)
var cXK=_oz(z,234,e,s,gg)
_(fWK,cXK)
var hYK=_mz(z,'image',['class',235,'mode',1,'src',2],[],e,s,gg)
_(fWK,hYK)
_(oVK,fWK)
_(oRH,oVK)
}
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
bOH.wxXCkey=1
oPH.wxXCkey=1
xQH.wxXCkey=1
oRH.wxXCkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,238,e,s,gg)){hGH.wxVkey=1
var oZK=_mz(z,'image',['bindload',239,'class',1,'src',2],[],e,s,gg)
_(hGH,oZK)
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,242,e,s,gg)){oHH.wxVkey=1
var c1K=_v()
_(oHH,c1K)
var o2K=_oz(z,244,e,s,gg)
var l3K=_gd(x[0],o2K,e_,d_)
if(l3K){
var a4K=_1z(z,243,e,s,gg) || {}
var cur_globalf=gg.f
c1K.wxXCkey=3
l3K(a4K,a4K,c1K,gg)
gg.f=cur_globalf
}
else _w(o2K,x[0],1,13371)
}
var cIH=_v()
_(fEH,cIH)
if(_oz(z,245,e,s,gg)){cIH.wxVkey=1
var t5K=_v()
_(cIH,t5K)
var e6K=_oz(z,247,e,s,gg)
var b7K=_gd(x[0],e6K,e_,d_)
if(b7K){
var o8K=_1z(z,246,e,s,gg) || {}
var cur_globalf=gg.f
t5K.wxXCkey=3
b7K(o8K,o8K,t5K,gg)
gg.f=cur_globalf
}
else _w(e6K,x[0],1,13515)
}
var oJH=_v()
_(fEH,oJH)
if(_oz(z,248,e,s,gg)){oJH.wxVkey=1
var x9K=_v()
_(oJH,x9K)
var o0K=_oz(z,250,e,s,gg)
var fAL=_gd(x[0],o0K,e_,d_)
if(fAL){
var cBL=_1z(z,249,e,s,gg) || {}
var cur_globalf=gg.f
x9K.wxXCkey=3
fAL(cBL,cBL,x9K,gg)
gg.f=cur_globalf
}
else _w(o0K,x[0],1,13697)
}
var lKH=_v()
_(fEH,lKH)
if(_oz(z,251,e,s,gg)){lKH.wxVkey=1
var hCL=_mz(z,'exception',['bindrefresh',252,'type',1,'visible',2],[],e,s,gg)
_(lKH,hCL)
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
cIH.wxXCkey=1
oJH.wxXCkey=1
lKH.wxXCkey=1
lKH.wxXCkey=3
_(r,fEH)
var oDH=_v()
_(r,oDH)
if(_oz(z,255,e,s,gg)){oDH.wxVkey=1
var oDL=_v()
_(oDH,oDL)
var cEL=_oz(z,257,e,s,gg)
var oFL=_gd(x[0],cEL,e_,d_)
if(oFL){
var lGL=_1z(z,256,e,s,gg) || {}
var cur_globalf=gg.f
oDL.wxXCkey=3
oFL(lGL,lGL,oDL,gg)
gg.f=cur_globalf
}
else _w(cEL,x[0],1,13946)
}
_ic(x[3],e_,x[0],e,s,r,gg);
oDH.wxXCkey=1
oBH.pop()
oBH.pop()
xCH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketStub/slide.wxml'] = [$gwx49_XC_4, './pages/ticketStub/slide.wxml'];else __wxAppCode__['pages/ticketStub/slide.wxml'] = $gwx49_XC_4( './pages/ticketStub/slide.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketStub/slide.wxss'] = setCssToHead([[2,"./pages/ticketStub/template/_custom.wxss"],[2,"./pages/ticketStub/template/_blind-box.wxss"],"body{background-color:#030416;width:100%}\n.",[1],"stub-wrapper{background-image:url(https://obj.pipi.cn/festatic/common/image/a2df203721e1f190b1cbbde9622cfe43.png);background-repeat:no-repeat;background-size:100% 100%;min-height:100vh;width:100%}\n.",[1],"stub-wrapper .",[1],"rarity-stub{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:absolute;width:100%}\n.",[1],"stub-wrapper .",[1],"stub-title{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;height:",[0,42],";letter-spacing:0;line-height:",[0,42],";opacity:.7;padding:",[0,80]," 0 ",[0,16],";text-align:center}\n.",[1],"stub-wrapper .",[1],"movie-name-wrapper{-webkit-align-items:center;align-items:center;color:#dfeaf2;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,48],";font-weight:500;height:",[0,66],";-webkit-justify-content:center;justify-content:center;letter-spacing:0;width:100vw}\n.",[1],"stub-wrapper .",[1],"movie-name-wrapper .",[1],"movie-name{max-width:calc(100% - ",[0,100],");overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"stub-wrapper .",[1],"movie-name-wrapper::before{background-image:url(https://obj.pipi.cn/festatic/common/image/986a89dc0f04667662ed3cf64e4e94dd.png);margin-right:",[0,12],"}\n.",[1],"stub-wrapper .",[1],"movie-name-wrapper::after,.",[1],"stub-wrapper .",[1],"movie-name-wrapper::before{background-repeat:no-repeat;background-size:100% 100%;content:\x22\x22;display:block;height:",[0,34],";width:",[0,34],"}\n.",[1],"stub-wrapper .",[1],"movie-name-wrapper::after{background-image:url(https://obj.pipi.cn/festatic/common/image/82e0543f8eb75e08c2f95d7dc49a4d3c.png);margin-left:",[0,12],"}\n.",[1],"stub-wrapper .",[1],"movie-name-placeholder{height:",[0,66],"}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;margin:auto;position:relative}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"stub-img{display:block;width:100%}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"stub-cover-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;overflow-y:hidden;position:absolute;top:0}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"stub-cover-wrapper .",[1],"stub-cover{background-image:url(https://obj.pipi.cn/festatic/common/image/b68b9f66bcfc5063c9ac4178101e689d.png);background-repeat:no-repeat;-webkit-flex-shrink:0;flex-shrink:0;height:100%;overflow:hidden;transition:height 1s linear}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"stub-cover-wrapper .",[1],"animation-img{-webkit-flex-grow:0;flex-grow:0;-webkit-transform:translateY(-100%);transform:translateY(-100%);width:100%}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"stub-cover-wrapper .",[1],"click-guide-img{pointer-events:none;position:absolute}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"custom-entry{-webkit-align-items:center;align-items:center;-webkit-backdrop-filter:blur(",[0,16],");backdrop-filter:blur(",[0,16],");background-color:rgba(0,0,0,.49);bottom:0;color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,2],";position:absolute;right:0}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"custom-entry-img{bottom:0;pointer-events:none;position:absolute;right:0}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"custom-guide-wrapper{bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:row-reverse;flex-direction:row-reverse;position:absolute;right:0}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"swiper-item .",[1],"custom-guide-animate{opacity:0}\n.",[1],"stub-wrapper .",[1],"stub-swiper .",[1],"dynamic-scale{-webkit-animation:dynamicScale 1s linear;animation:dynamicScale 1s linear}\n@-webkit-keyframes dynamicScale{0%{-webkit-transform:scale(1);transform:scale(1)}\n80%{-webkit-transform:scale(.8);transform:scale(.8)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes dynamicScale{0%{-webkit-transform:scale(1);transform:scale(1)}\n80%{-webkit-transform:scale(.8);transform:scale(.8)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"stub-wrapper .",[1],"guest-img-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;margin:auto}\n.",[1],"stub-wrapper .",[1],"guest-img-wrapper .",[1],"stub-img{display:block;width:100%}\n.",[1],"stub-wrapper .",[1],"stub-gift-form{box-sizing:border-box;color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],";opacity:.4;padding-top:",[0,16],";text-align:center}\n.",[1],"stub-wrapper .",[1],"stub-indicator{margin-bottom:",[0,56],";text-align:center}\n.",[1],"stub-wrapper .",[1],"stub-indicator .",[1],"current{color:#fff;font-family:MaoYanHeiTi-Regular;font-size:",[0,48],";font-weight:400;letter-spacing:0;opacity:.9}\n.",[1],"stub-wrapper .",[1],"stub-indicator .",[1],"divider{font-family:Helvetica}\n.",[1],"stub-wrapper .",[1],"stub-indicator .",[1],"divider,.",[1],"stub-wrapper .",[1],"stub-indicator .",[1],"total{color:#fff;font-size:",[0,34],";font-weight:400;letter-spacing:",[0,6.8],";line-height:",[0,40],";opacity:.7}\n.",[1],"stub-wrapper .",[1],"stub-indicator .",[1],"total{font-family:MaoYanHeiTi-Regular}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper{bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;left:0;margin-bottom:max(",[0,30],",env(safe-area-inset-bottom));position:fixed;width:100%}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper .",[1],"stub-btn{-webkit-align-items:center;align-items:center;background-color:initial!important;color:hsla(0,0%,100%,.7)!important;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;-webkit-justify-content:center;justify-content:center;letter-spacing:0;line-height:",[0,36],";overflow:initial;padding:0;position:relative}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper .",[1],"stub-btn .",[1],"stub-btn-icon{height:",[0,64],";margin-bottom:",[0,6],";width:",[0,64],"}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper .",[1],"stub-btn .",[1],"stub-btn-new{height:",[0,32],";left:50%;position:absolute;top:",[0,10],";-webkit-transform:translate(0,-50%);transform:translate(0,-50%)}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper .",[1],"stub-btn .",[1],"stub-btn-tip{height:",[0,122],";position:absolute;right:",[0,8],";top:",[0,-34],";-webkit-transform:translate(0,-100%);transform:translate(0,-100%);width:",[0,314],"}\n.",[1],"stub-wrapper .",[1],"stub-btn-wrapper .",[1],"disabled-style{color:hsla(0,0%,100%,.25)!important}\n.",[1],"stub-wrapper .",[1],"guest-stub-btn-wrapper{bottom:0;box-sizing:border-box;left:0;margin-bottom:max(",[0,30],",env(safe-area-inset-bottom));padding:0 ",[0,112],";position:fixed;width:100%}\n.",[1],"stub-wrapper .",[1],"guest-stub-btn-wrapper .",[1],"stub-btn{-webkit-align-items:center;align-items:center;background-color:rgba(109,120,178,.24)!important;border-radius:",[0,40],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;-webkit-justify-content:center;justify-content:center;letter-spacing:0}\n.",[1],"stub-wrapper .",[1],"guest-stub-btn-wrapper .",[1],"stub-btn .",[1],"stub-btn-icon{margin-left:",[0,8],";width:",[0,10],"}\n.",[1],"stub-guide-masker{height:100%;left:0;position:fixed;top:0;width:100%;z-index:999}\n.",[1],"stub-card-wrapper{top:",[0,260],";z-index:1000}\n.",[1],"stub-card-wrapper,.",[1],"stub-guide-wrapper{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;width:100%}\n.",[1],"stub-guide-wrapper{pointer-events:none;z-index:998}\n.",[1],"stub-guide-wrapper .",[1],"stub-guide{background:rgba(0,0,0,.7);border-radius:",[0,24],";height:",[0,222],";width:",[0,302],"}\n.",[1],"stub-guide-wrapper .",[1],"stub-guide .",[1],"guide-img{display:block;height:",[0,148],";margin:0 auto;width:",[0,148],"}\n.",[1],"stub-guide-wrapper .",[1],"stub-guide .",[1],"guide-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,36],";opacity:.76;text-align:center}\n.",[1],"audio-wrapper{background-image:linear-gradient(179deg,transparent,rgba(0,0,0,.94));border-radius:0 0 ",[0,8]," ",[0,8],";bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;height:42%;-webkit-justify-content:center;justify-content:center;overflow:hidden;padding-top:13%;position:absolute}\n.",[1],"audio-wrapper .",[1],"audio-bg-wrapper{-webkit-animation:audioWrapperAnimate 3.7s linear infinite;animation:audioWrapperAnimate 3.7s linear infinite}\n.",[1],"audio-wrapper .",[1],"audio-bg-wrapper .",[1],"audio-bg-img{-webkit-animation:audioAnimate 3.7s linear infinite;animation:audioAnimate 3.7s linear infinite;display:block;-webkit-flex-shrink:0;flex-shrink:0;-webkit-transform-origin:center;transform-origin:center}\n.",[1],"audio-wrapper .",[1],"play-btn{-webkit-align-items:center;align-items:center;bottom:",[0,32],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;position:absolute}\n.",[1],"audio-wrapper .",[1],"play-btn .",[1],"play-btn-icon{display:block;height:",[0,28],";margin-right:",[0,10],";width:",[0,28],"}\n@-webkit-keyframes audioWrapperAnimate{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n81%{-webkit-transform:translateY(80%);transform:translateY(80%)}\n100%{-webkit-transform:translateY(80%);transform:translateY(80%)}\n}@keyframes audioWrapperAnimate{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n81%{-webkit-transform:translateY(80%);transform:translateY(80%)}\n100%{-webkit-transform:translateY(80%);transform:translateY(80%)}\n}@-webkit-keyframes audioAnimate{0%{opacity:0;-webkit-transform:scale(1) rotate(0);transform:scale(1) rotate(0)}\n81%{opacity:.7;-webkit-transform:scale(1.3) rotate(-60deg);transform:scale(1.3) rotate(-60deg)}\n100%{opacity:0;-webkit-transform:scale(1.3) rotate(-70deg);transform:scale(1.3) rotate(-70deg)}\n}@keyframes audioAnimate{0%{opacity:0;-webkit-transform:scale(1) rotate(0);transform:scale(1) rotate(0)}\n81%{opacity:.7;-webkit-transform:scale(1.3) rotate(-60deg);transform:scale(1.3) rotate(-60deg)}\n100%{opacity:0;-webkit-transform:scale(1.3) rotate(-70deg);transform:scale(1.3) rotate(-70deg)}\n}.",[1],"audio-control-wrapper{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.4);border-radius:",[0,30],";display:-webkit-flex;display:flex;height:",[0,52],";-webkit-justify-content:center;justify-content:center;position:fixed;right:",[0,40],";top:",[0,40],";width:",[0,72],";z-index:99}\n.",[1],"audio-control-wrapper .",[1],"audio-control-btn{display:block;height:",[0,32],";width:",[0,32],"}\n.",[1],"tem-img{height:0;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/ticketStub/slide.wxss:1:68)",{path:"./pages/ticketStub/slide.wxss"});
}