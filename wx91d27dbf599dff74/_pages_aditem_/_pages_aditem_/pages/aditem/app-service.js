var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/aditem/components/adpacket/adpacket',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/aditem/components/specific/specific',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/aditem/index',{"navigationBarTitleText":"京东购物-商品详情","usingComponents":{"Specific":"./components/specific/specific","AddressLayer":"/pages/common-components/address-layer/index","login-layer":"/pages/common-components/login-layer/login-layer","Adpacket":"./components/adpacket/adpacket"},"componentPlaceholder":{"AddressLayer":"view","login-layer":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/aditem/index",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42 || [];
__WXML_GLOBAL__.ops_set.$gwx42=z;
__WXML_GLOBAL__.ops_init.$gwx42=true;
var nv_require=function(){var nnm={"m_./pages/aditem/index.wxml:getConfig":np_1,"m_./pages/aditem/index.wxml:relativeTime":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/aditem/index.wxml']={};
f_['./pages/aditem/index.wxml']['relativeTime'] =nv_require("m_./pages/aditem/index.wxml:relativeTime");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = function nv_relativeTime(nv_time,nv_now){nv_now=undefined===nv_now?Date.nv_now():nv_now;var nv_leftSeconds = (nv_now - nv_time) / 1000;if (nv_leftSeconds < 60){return('刚刚')} else if (nv_leftSeconds < 3600){return(Math.nv_floor(nv_leftSeconds / 60) + '分钟前')} else if (nv_leftSeconds < 86400){return(Math.nv_floor(nv_leftSeconds / 3600) + '小时前')} else {return(Math.nv_floor(nv_leftSeconds / 86400) + '天前')}};return nv_module.nv_exports;}
f_['./pages/aditem/index.wxml']['getConfig'] =nv_require("m_./pages/aditem/index.wxml:getConfig");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = function nv_getConfig(nv_lpcfgMessage,nv_pos){var nv_lpconfig = nv_parseInt(nv_lpcfgMessage,16);if (nv_isNaN(nv_lpconfig)){return(true)} else if ((nv_pos == 2 || nv_pos == 3) && (!(nv_lpconfig & (1 << 2)) != 0) && (!(nv_lpconfig & (1 << 3)) != 0)){return(true)} else {return((nv_lpconfig & (1 << nv_pos)) != 0)}};return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx42();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:a;return"dev"===t?e+"_dev":"pre"===t?e+"_pre":"prod"===t?"getorderinfo"===e||"submitorder"===e?"aditem_"+e:e:void console.error("环境错误")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAddressListAPI=exports.getprice=exports.submitorder=exports.getorderinfo=exports.initItem=exports.getpromoteinfo=exports.getVideo=exports.getOrders=exports.setAddrData=exports.getAddressDesc=exports.getAddressId=exports.getAreaId=exports.checkServiceStatus=exports.BASE_URL=exports.businessId=exports.fixBody=exports.getStock=void 0;var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},o=e(require("../../common/request/request.js")),n=e(require("../../common/user_info.js")),d=require("@base/url"),i="342a9",a="prod",s="dev"===a?"https://beta-api.m.jd.com":"https://api.m.jd.com",c={CHECK_SERVICE_STATUS:"https://chat1.jd.com/api/checkChat",ORDER_LIST:"https://wi.jd.com/fcgi-bin/marquee_banner",VIDEO_ITEM:"https://wi.jd.com/fcgi-bin/item/getvideourl",GET_BANNER_INFO:"https://wi.jd.com/aditem/bannerinfo"};exports.getStock=function(e){var t={method:"GET",priority:"HIGH",verifyCode:i,url:s+"/stock",color:!0,channel:"http-direct",dataType:"jsonp",data:r({appid:"aditem_wx_jd",functionId:"pc_stock"},e),header:{"Content-Type":"application/x-www-form-urlencoded"}};return o.request(t)},exports.fixBody=function(e){if("string"==typeof e)if(0===e.indexOf("{"))try{e=JSON.parse(e)}catch(t){console.error("body parse error",e)}else try{e=JSON.parse(e.replace(/^[^(]*\(/,"").replace(/\)[^)]*$/,""))}catch(t){console.error("body parse error",e)}return e},exports.businessId=i,exports.BASE_URL=s,exports.checkServiceStatus=function(e){var t={pid:e,callback:"checkChat",t:Math.random()+""},r={url:c.CHECK_SERVICE_STATUS,data:t,channel:"http-direct"};return o.get(r).then(function(e){return e.body.code}).catch(function(e){var t=e.code,r=e.message;return Promise.reject({code:t,message:r})})},exports.getAreaId=function(){return n.getAddress().areaId||0},exports.getAddressId=function(){return n.getAddress().addressId||0},exports.getAddressDesc=function(){return n.getAddress().addressName||""},exports.setAddrData=function(e,t,r,o){n.updateAddress({addressId:e||0,areaId:t||0,areaName:r||"",addressName:o||""})},exports.getOrders=function(e){var t=e.venderId,r=e.size,n=void 0===r?20:r;if(!t)return Promise.resolve([]);var d={url:c.ORDER_LIST,data:{size:n,venderid:t,t:Math.random()},channel:"http-direct"};return o.get(d).then(function(e){var t=e.body;if(!t||0!=+t.errCode)throw console.log("WI商详订单接口调用失败 response >>>>>>>>>",e),new Error("接口返回失败: ["+t.errCode+"]");return t.data.map(function(e){return{user:e.pin,time:new Date(e.time+"+08:00").getTime(),id:e.orderId}})})},exports.getVideo=function(e){var t={url:c.VIDEO_ITEM,data:{sku:e},channel:"http-direct"};return o.get(t).then(function(e){return e.body})},exports.getpromoteinfo=function(e){return o.post({verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:JSON.stringify(e),appid:"aditem_wx_jd",functionId:t("bannerinfo"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}}).then(function(e){return e.body}).catch(function(e){Promise.reject(e)})},exports.initItem=function(e){var r=e.sku,n=e.areaid,a={priority:"HIGH",verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:(0,d.objToQuerystring)({sku:r,areaid:n,datatype:1,u_source:"wx_app",t:Math.random()}),appid:"aditem_wx_jd",functionId:t("adview"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}};return o.get(a)},exports.getorderinfo=function(e){return o.post({verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:JSON.stringify(e),appid:"aditem_wx_jd",functionId:t("getorderinfo"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}})},exports.submitorder=function(e){return o.post({verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:JSON.stringify(e),appid:"aditem_wx_jd",functionId:t("submitorder"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}})},exports.getprice=function(e){var r={method:"GET",priority:"HIGH",verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:(0,d.objToQuerystring)(e),appid:"aditem_wx_jd",functionId:t("getprice"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}};return o.request(r)},exports.getAddressListAPI=function(e){return o.post({verifyCode:i,url:s,color:!0,channel:"http-direct",data:{body:JSON.stringify(e),appid:"aditem_wx_jd",functionId:t("getaddress"),t:Date.now()},header:{"Content-Type":"application/x-www-form-urlencoded"}})};
},{isPage:false,isComponent:false,currentFile:'pages/aditem/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/components/adpacket/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.receivePacket=exports.getHit=void 0;var e=require("../../../../common/request/request"),t={RECEIVE_PACKET:"https://wi.jd.com/fcgi-bin/item/sendcouponnew",GET_HIT:"https://wi.jd.com/fcgi-bin/item/gethit"},r="adszPacket_wxapp_"+(new Date).getTime()+"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)});exports.getHit=function(x,n,i,o){var s=JSON.stringify(x),u={url:t.GET_HIT,data:{itemUrl:s,env:9,businessId:n,exp:i?1:0,sku:o,reportId:r},channel:"http-direct"};return e.request.get(u).then(function(e){return e.body})},exports.receivePacket=function(x,n,i,o,s,u,c){var a=JSON.stringify(x),d={url:t.RECEIVE_PACKET,data:{itemUrl:a,env:9,phone:"",businessId:i,idntity:o,sku:n,fp:s,eid:u,exp:c,reportId:r},channel:"http-direct"};return e.request.get(d).then(function(e){return e.body})};
},{isPage:false,isComponent:false,currentFile:'pages/aditem/components/adpacket/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/components/specific/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,a,n){this.success=function(i){var s={};if(e==f?((_=o(i))||(_=c(t,a)),v++):e==h&&(b=r(i.afterSale),y=r(i.packList),v++),2==v&&(s.afterSale=b,s.packInfo="string"==typeof y?y:"",s.specific=_,v=0,m))return m=!1,n(null,s)},this.fail=function(e){console.log("specCallback Error:",e),m&&(m=!1,i({err:e,cb:n}))}}function t(e,t){e.split(/<br[^>]+>/gi).forEach(function(e){if(e.indexOf("src")>0){var n=/<[img|IMG].*?src=["|'](.*?)["|']/gi,i=/src=['"]?([^'"]*)['"]?/i,o=e.match(n);if(o)for(var c=0;c<o.length;c++){var s=o[c].match(i);if(s[1]){var u={};u.type="image",u.value=s[1],t.push(u)}}}var l=r(e).replace("　　","");if(l){var p={};p.type="string",p.value=a(l),t.push(p)}})}function r(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""}function a(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")}function n(e){var t=/^(http:|https:)?\/\//i;return e&&t.test(e)?e:""}function i(e,t){var r="";switch(t=t||'"Network Error"',e){case p.default.RET_HTTP_RESPONSE_ERROR:r=p.default.Text_RET_HTTP_RESPONSE_ERROR;break;case p.default.RET_WS_CONNECT_ERROR:r=p.default.Text_RET_WS_CONNECT_ERROR;break;case p.default.RET_WS_REQUEST_TIMEOUT:r=p.default.Text_RET_WS_REQUEST_TIMEOUT;break;default:r=t}return r}function o(e){var t=[];try{var r=/<[tr].*?>(.*?)tr>/gi,a=/([^>]*?)<\/th>/gi,n=/([^>]*?)<\/td>/gi,i=e.match(r),o=void 0;if(i){for(var c=0;c<i.length;c++){var s=i[c].match(a);if(s&&s[0])o&&t.push(o),(o={}).content=[],o.title=s[0].replace("</th>","");else{var u=i[c].match(n);if(u){for(var l=[],p=0;p<u.length;p++)l.push(u[p].replace("</td>",""));o.content.push(l)}}}o&&(t.push(o),o=null)}}catch(e){console.log("createSpecArray Fail"+e)}return t}function c(e,t){var r=[],a={};if(a=e||(t||{})){var n={};n.content=[],n.title="";for(var i in a){var o=[],c="";c=(o=a[i]||[])instanceof Array?o[0]:o;var s=[];s.push(i),s.push(c),n.content.push(s)}r.push(n)}return r}function s(){_=[],y={},b="",v=0}var u=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},l=require("../../../../common/request/request.js"),p=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/http_constant.js")),g=require("../../api"),d={GLOBAL_NOTICE:"https://hk.jd.com/notice/getInfo.do"},f="1",h="2",m=!0,v=0,_=void 0,y=void 0,b=void 0;module.exports={getGlobalNotice:function(e,t){if(!e||!t)return Promise.resolve([]);var r={url:d.GLOBAL_NOTICE,data:{callback:"globalBuyNoticeCB",platform:"3",category:e,type:t},channel:"http-direct"},a=/<img\b.*?(?:>|\/>)/gi,n=/<img\b.*?src=["|'](.*?)["|']/;return l.request.get(r).then(function(e){var t=e.body;if(t.notices&&t.notices.length){var r=[];return t.notices.forEach(function(e){var t=e.htmlNotice.match(a),i=[];t&&t.forEach(function(e){var t=n.exec(e);t[1]&&i.push(t[1])}),r.push(i)}),r}return[]}).catch(function(e){var t=e.code,r=e.message;return Promise.reject({code:t,message:r})})},getInfo:function(e,r,a,o){var c=e,s=a||"d"+c,p={method:"GET",priority:"HIGH",verifyCode:g.businessId,url:g.BASE_URL+"/service/go.action",color:!0,channel:"http-direct",data:u({appid:"aditem_wx_jd",functionId:"weixin_service_go_action"},{skuId:c,k:s,type:o?"plus":"normal"})};return new Promise(function(e,a){l.request.get(p).then(function(i){var o=i.body;if("2"===r||"3"===r){var c=r,s={productFeatures:"产品特色",editerDesc:"编辑推荐",contentDesc:"内容简介",authorDesc:"作者简介",image:"内页插图",comments:"精彩书评",catalogue:"目录",bookAbstract:"精彩书摘",introduction:"前言/序言"},u={productFeatures:"产品特色",editerDesc:"编辑推荐",contentDesc:"专辑介绍",biography:"艺人介绍",catalogue:"曲目",comments:"精彩赏评",image:"精彩剧照",mvdColor:"色差"};if("1"==o.success){var l=[],p=2==c?s:u;for(var g in p)if(o[g]){var d={},f=[];if("image"==g){d.title=p[g];for(var h=o[g].split(";")||[],m=0,v=h.length;m<v;m++){var _={};_.type="image",_.value=h[m],f.push(_)}d.content=f,l.push(d)}else if(o[g].indexOf("<p>")>=0){var y=/<p>(.*?)<\/p>/gi,b=o[g].match(y);if(b){for(var S=0;S<b.length;S++)t(b[S],f);f.length>0&&(d.title=p[g],d.content=f,l.push(d))}}else t(o[g],f),d.title=p[g],d.content=f,l.push(d)}e(l)}else a("该商品暂无商品详情")}else{o&&o.content?o=(o=o.content).replace(/\\/gi,"").replace(/\n/gi,"").replace(/\r/gi,""):a("没有图片");var R=[],E=/background-image:url\((.*?)\)/gi,T=o.match(E);if(T)for(var I=0;I<T.length;I++)if(T[I].indexOf("360buyimg")){var P=T[I].replace("background-image:url(","").replace(")","");n(P)&&R.push(P)}var w=/[(&lt;)<][img|IMG].*?src=["|'](.*?)["|']/gi,N=/src=['"]?([^'"]*)['"]?/i,C=o.match(w);if(C)for(var D=0;D<C.length;D++){var O=C[D].match(N);n(O[1])&&R.push(O[1])}R.length>0?e(R):a("没有图片")}}).catch(function(e){var t=i(e.code,e.message);a(t)})})},getSpec:function(t,r,a,n,i){if(s(),2==r||3==r){var o={},c=[],p={content:[],title:2==r?"图书参数":"音像参数"},d={ISBN:"ISBN",ISSN:"ISSN",BookName:"营销书名",ForeignBookName:"外文书名",Language:"图书语言",Author:"作者",Editer:"编者",Proofreader:"校对",Remarker:"注释",Transfer:"译者",Drawer:"绘者",Publishers:"出版社",PublishNo:"出版社号",Series:"丛书名",Brand:"品牌",Package:"包装(装帧)",Pages:"页数",BatchNo:"版次",PublishTime:"出版时间",SizeAndHeight:"尺寸及重量",ChinaCatalog:"中国法分类号",Sheet:"印张",Papers:"用纸",Attachment:"附件",AttachmentNum:"附件数量",PackNum:"套装数量",Letters:"字数",KeyWords:"主题词",PickState:"捡货标记",Compile:"编纂",Photography:"摄影",Dictation:"口述",Read:"朗读",Finishing:"整理",Write:"书写",saleDate:"上架时间",Format:"开本"},v={Aka:"又名",Brand:"品牌",Foreignname:"外文名",ISBN:"ISBN",Mvd_Wxjz:"文像进字",Mvd_Gqyz:"国权音字",Mvd_wyjz:"文音进字",ISRC:"ISRC",Mvd_Dcz:"电出字",Mvd_Xcyg:"新出音管",Press:"出版社",Publishing_Company:"发行公司",Production_Company:"出品公司",Copyright:"版权提供",Actor:"演员",Director:"导演",Dub:"配音",Voiceover:"解说者",Screenwriter:"编剧",Producer:"监制",Singer:"演唱者",Performer:"演奏者",Authorsstr:"作词",Compose:"作曲",Command:"指挥",Orchestra:"知名乐团",Media:"介质",Soundtrack:"碟数",Number_Of_Discs:"碟片数",Episode:"集数",Record_Number:"唱片数量",Publication_Date:"出版日期",Release_Date:"投放市场的日期",ReleaseDate:"上映日期",Accessories:"附件",Included_Additional_Item:"附件数量",Set_The_Number_Of:"套装数量",Region:"区码",Length:"片长",Screen_Ratio:"屏幕比例",Audio_Encoding_Chinese:"音频格式",Quality_Description:"品质说明",Dregion:"地区",Language:"图书语言",Language_Dubbed:"配音语言",Language_Subtitled:"字幕语言",Version_Language:"版本语言",Language_Pronunciation:"发音语言",Menu_Language:"菜单语言",Platform:"操作系统",Minimum_System_Requirement_Description:"最低配置要求",Recommended_System_Description:"推荐配置要求",Online_Play_Description:"在线游戏",Awards:"获奖情况",Type_Keywords:"商品类型关键词",Keywords:"主题词",Readers:"读者对象",Number_Of_Players:"游戏人员数量",Mfg_Minimum:"最小年龄",Mfg_Maximum:"最大年龄",Compile:"编纂",Photography:"摄影",Dictation:"口述",Read:"朗读",Finishing:"整理",Write:"书写",Version:"产品评级（可链入搜索结果页）",Color:"厂牌（可链入搜索结果页）",Type:"录音模式",Format:"画面色彩",saleDate:"上架时间:"},_=Array.isArray||function(e){return"[object Array]"===Object.prototype.toString.call(e)},y=2==r?d:v;for(var b in y){var S=[];if(a&&a[b]){if(_(a[b])){for(var R,E=[],T=0,I=a[b].length;T<I;T++)(R=a[b][T].replace(/(^\s*)|(\s*$)/g,""))&&E.push(R);if(E.length<1)continue;S.push(y[b]),S.push(E.join(","))}else S.push(y[b]),S.push(a[b]);p.content.push(S)}}return c.push(p),o.afterSale="",o.packInfo="",o.specific=c,i(null,o)}m=!0;var P={k:"g"+t,usource:"wxapp",t:Math.random()},w=new e(f,n,a.expandAttrDesc,i);l.request.get({priority:"HIGH",verifyCode:g.businessId,url:g.BASE_URL+"/service/go.action",color:!0,channel:"http-direct",dataType:"text",data:u({},P,{appid:"aditem_wx_jd",functionId:"weixin_service_go_action",t:Date.now()}),header:{"Content-Type":"application/x-www-form-urlencoded"}}).then(function(e){var t=e.body;w.success(t)}).catch(function(e){var t=e.code;e.message,w.fail(t)});var N={k1:t,usource:"wxapp",t:Math.random()},C=new e(h,n,a.expandAttrDesc,i);l.request.get({priority:"HIGH",verifyCode:g.businessId,url:g.BASE_URL+"/service/go.action",color:!0,channel:"http-direct",data:u({},N,{appid:"aditem_wx_jd",functionId:"weixin_service_go_action",t:Date.now()}),header:{"Content-Type":"application/x-www-form-urlencoded"}}).then(function(e){var t=e.body;C.success(t)}).catch(function(e){var t=e.code;e.message,C.fail(t)})}};
},{isPage:false,isComponent:false,currentFile:'pages/aditem/components/specific/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/elk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ElkReport=void 0;var t=function(){function e(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),t}}(),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../common/cookie-v2/cookie")),o=require("@base/datetime"),i=function(){function i(t){e(this,i),this.project=t.project||"",this.reportid=t.reportid||"",this.scene=wx.getLaunchOptionsSync().scene,this.referrer=JSON.stringify(wx.getLaunchOptionsSync().query),this.sku=wx.getLaunchOptionsSync().query.sku||"",this.pin=r.getCookie("pin"),this.cookie=r.getCookie()}return t(i,[{key:"elkreport",value:function(e){e.sku&&(this.sku=e.sku);var t=[{type:e.type||"id",project:this.project||"",reportid:this.reportid||"",id:e.id||"",reportDate:(0,o.format)(Date.now(),"yyyy-MM-ddTh:m:s.S")+"+0800",scene:this.scene,referrer:this.referrer,url:JSON.stringify(this.getpageItems()),sku:this.sku,pin:this.pin,cookie:this.cookie}];wx.request({url:"https://wi.jd.com/itemtools/elkreport",data:t,method:"POST",success:function(e){}})}},{key:"getpageItems",value:function(){for(var e=getCurrentPages(),t=[],r=e.length>3?3:e.length,o=e.length-1;o>=e.length-r;o--){var i={};i.options=e[o].options,i.route=e[o].route,t.push(i)}return t}}]),i}();exports.ElkReport=i;
},{isPage:false,isComponent:false,currentFile:'pages/aditem/elk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/init.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){wx.$pkgapp||(wx.$pkgapp=require("./pkgapp.js"),wx.$request=require("../../common/request/request.js").request,wx.$pkgapp.onLaunch({query:{}}),wx.$pkgapp.onShow({query:{}}))}Object.defineProperty(exports,"__esModule",{value:!0}),e(),exports.default={init:e};
},{isPage:false,isComponent:false,currentFile:'pages/aditem/init.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/item_bean.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});exports.ItemBean=function t(){e(this,t),this.skuId=0,this.skuName="",this.AdvertCount={ad:""},this.skuPrice={p:"-1.00",op:"-1.00"},this.ad="",this.category=[0,0,0],this.images=[],this.promov2=[],this.stock={StockState:33,serviceInfo:"由 商家 发货，并提供售后服务。",IsPurchase:!1,ArrivalDate:"",cla:[],rid:null,PopType:0,vd:null,isJDexpress:"0",isSam:!1,Dti:null,rn:-1,afsCode:1,support:[],dcashDesc:"",area:{countyName:"宝安区",success:!0,townName:"",cityName:"深圳市",provinceName:"广东"},Dc:[{ordermin:0,dcash:0,dtype:0,freihtType:1}],rfg:0,stockDesc:"",channel:1,sidDely:"-1",skuState:1,Ext:"fare:0,is7ToReturn:1",realSkuId:0,StockStateName:"现货",weightValue:"",D:{vender:"",id:0,df:"",po:"true",deliver:"",cg:"",url:"",vid:0,type:0,linkphone:""}}};
},{isPage:false,isComponent:false,currentFile:'pages/aditem/item_bean.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/aditem/pkgapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(n[o]=e[o]);return n.default=e,n}function n(e){return e&&e.__esModule?e:{default:e}}require("../../common/report/report.js"),require("../../common/polyfill.js");var o=n(require("../../common/checkForUpdate.js")),r=e(require("../../common/localStorage.js")),t=require("../../api/Ptag/v.js"),s=n(require("../../libs/emitter")),i=e(require("../../common/cookie-v2/cookie")),c=e(require("../../common/user_info.js")),u=e(require("../../common/login/login.js")),a=e(require("../../common/utils.js")),l=e(require("../../common/buildVersion")).VERSION_BUILD_TIME,f={systemInfo:{},networkType:"wifi",webpSupport:!1,firstOnShow:!0,userInfo:{},scene:"",referrerInfo:{},wxacode:{},indexTips:{path:"",text:""},wxAppName:"jd",isWXSearchScene:!1,version:"5.7.36",appId:"wx91d27dbf599dff74",debug:require("../../common/debug.js"),onLaunch:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log(">>>>>> Independence App onLaunch"),a.handleQueryScene(n.query),i.setCookie({data:{buildtime:l,wxapp_type:1},defaultExpires:!0}),r.checkAndClearAllIfNeeded(),this.afterLoginRunFuns.push(function(n){n||(e.userInfo=c.gUserData())}),c.initUserData(),(0,t.initAppReport)(),wx.getNetworkType({success:function(n){e.networkType=n.networkType}}),wx.onNetworkStatusChange&&wx.onNetworkStatusChange(function(n){e.networkType=n.networkType}),wx.getSystemInfo({success:function(n){var o=n.platform,r=n.SDKVersion;e.webpSupport="android"==o||"devtools"==o,e.bRenderCb=r>="1.5.0",e.systemInfo=n,e.systemInfo.isQB&&i.setCookie({data:{wxapp_type:5},defaultExpires:!0})}}),this.scene=n.scene||""},onShow:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log(">>>>>> Independence App onShow"),console.log("App onShow 参数: ",n),a.handleQueryScene(n.query),1036==n.scene?(console.log("app分享参数:"),console.log(n),"pages/item/detail/detail"===n.path&&n.query.sku&&(this.isAppShare={status:!0,sku:n.query.sku})):(console.log("===============非app分享场景"),this.isAppShare={status:!1}),this.referrerInfo=n.referrerInfo||{},this.scene=n.scene||this.scene||"",this.EA_PTAG=n.query?n.query.EA_PTAG||n.query.ea_ptag||"":"";var r=["1000","1005","1042","1053","1055"];if(this.scene&&r.indexOf(""+this.scene)>=0?this.isWXSearchScene=!0:this.isWXSearchScene=!1,(0,o.default)(),this.firstOnShow)return setTimeout(function(){e.firstOnShow=!1},2e3),!0;-1!=[1038,1037].indexOf(n.scene)?c.getUserInfo(function(e,n){0==e?console.log("frontend update account success"):console.warn("frontend update account fail")}):u.getLoginPromise().then(function(){console.log("frontend login success")}).catch(function(){console.warn("frontend login fail")}),c.initUserData()},onHide:function(){console.log("App onHide"),r.checkAndClearExpired()},onError:function(e){console.log("app内错误信息上报",e.replace(/(\r\n|\r|\n)+/g," "));for(var n=["getStorage:fail","getStorageSync:fail","Callback was already called"],o=0,r=n.length;o<r;o++){var t=n[o];if(-1!=e.indexOf(t))return}},afterLoginRunFuns:[],runLoginPromiseFun:function(e){this.afterLoginRunFuns.forEach(function(n){n&&n(e)}),this.afterLoginRunFuns=[]},event:new s.default(void 0)};module.exports=f;
},{isPage:false,isComponent:false,currentFile:'pages/aditem/pkgapp.js'});$gwx42_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_0 || [];
function gz$gwx42_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWin']])
Z([3,'hide'])
Z([3,'Packet_Flow'])
Z([3,'PacketFlow'])
Z([3,'bubble'])
Z([3,'login_Win'])
Z([3,'Packet_Win'])
Z([[2,'=='],[[7],[3,'couponKind']],[1,'0']])
Z([3,'Packet_Coup'])
Z([[2,'!='],[[7],[3,'couponStyle']],[1,3]])
Z([[2,'=='],[[7],[3,'couponStyle']],[1,3]])
Z([[2,'!=='],[[7],[3,'couponKind']],[1,'0']])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_0=true;
var x=['./pages/aditem/components/adpacket/adpacket.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1,'id',2],[],e,s,gg)
var oD=_mz(z,'view',['catch:tap',4,'class',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',6,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,10,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',12,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,14,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(hG,lK)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/aditem/components/adpacket/adpacket.wxml'] = [$gwx42_XC_0, './pages/aditem/components/adpacket/adpacket.wxml'];else __wxAppCode__['pages/aditem/components/adpacket/adpacket.wxml'] = $gwx42_XC_0( './pages/aditem/components/adpacket/adpacket.wxml' );
	;__wxRoute = "pages/aditem/components/adpacket/adpacket";__wxRouteBegin = true;__wxAppCurrentFile__="pages/aditem/components/adpacket/adpacket.js";define("pages/aditem/components/adpacket/adpacket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/finger-report/index")),e=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}(require("./api.js"));new t.JDComponent({properties:{identityName:String,skuId:String,useExp:Boolean,bussinessId:Number},data:{pageObj:{},loginFlag:1,fp:"",eid:"",packetEnd:0,gethitRes:{winpopText:"",exp:0,pin:"",winpop:0},couponInfo:{},showWin:!1,quota:"",discount:"",couponKind:"",couponStyle:"",limitStr:"",couponLim:"",formatTime:{hours:0,minutes:0,seconds:0,mseconds:0}},ready:function(){var t=this,e=getCurrentPages(),a=e&&e.length&&e[e.length-1]&&e[e.length-1].options||{};this.data.pageObj=a;var n=new o.default({from:"4"});n.report().then(function(){t.data.eid=n.fmInfo.eid||"",t.data.fp=n.fmInfo.fp||"",t.init()})},methods:{init:function(){var t=this;e.getHit(this.data.pageObj,this.data.bussinessId,this.data.useExp,this.data.skuId).then(function(o){t.setData({gethitRes:o.data}),1==t.data.gethitRes.winpop&&t.setPacket()})},setPacket:function(){var t=this;e.receivePacket(this.data.pageObj,this.data.skuId,this.data.bussinessId,this.data.identityName,this.data.fp,this.data.eid,this.data.gethitRes.exp).then(function(o){t.setData({couponInfo:o.data.coupon||{},showWin:0==o.errCode&&o.data.coupon&&0!=o.data.coupon.batchId,quota:28==o.data.coupon.couponStyle||3==o.data.coupon.couponStyle?o.data.coupon.discountItems[0].quota:o.data.coupon.quota,discount:28==o.data.coupon.couponStyle||3==o.data.coupon.couponStyle?o.data.coupon.discountItems[0].discount:o.data.coupon.discount,couponKind:o.data.coupon.couponKind,limitStr:o.data.coupon.limitStr,couponStyle:o.data.coupon.couponStyle}),t.setData({couponLim:28==o.data.coupon.couponStyle?"每满"+t.data.quota+"元可用":"满"+o.data.coupon.quota+"元可用"}),t.getCouponTimeLeft(o.data.coupon.endTime)})},getCouponTimeLeft:function(t){var o=this;this._timeSroll&&this.$clearInterval(this._timeSroll),0<t&&(this._timeSroll=this.$setInterval(function(){t=o.doScroll(t)},100))},doScroll:function(t){t=this.data.couponInfo.endTime-Date.now();var o=this.getTimeDetail(t);return t>0&&this.setData({formatTime:o}),t},getTimeDetail:function(t){var o=t;if(!(o<=0)){var e=0,a=0,n=0,i=Math.floor(o%1e3/100);return o=parseInt(o,10)||0,o=Math.floor(o/1e3),e=Math.floor(o/3600),o-=3600*e,a=Math.floor(o/60),n=o-60*a,{hours:e,minutes:a,seconds:n,mseconds:i}}},hide:function(){this.setData({showWin:!1})},bubble:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/aditem/components/adpacket/adpacket.js'});require("pages/aditem/components/adpacket/adpacket.js");$gwx42_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_1 || [];
function gz$gwx42_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'xlist_item'])
Z([a,[3,'min-height: '],[[6],[[7],[3,'tab']],[3,'minHeight']],[3,';']])
Z([3,'section_intro'])
Z([[2,'!='],[[6],[[7],[3,'tab']],[3,'index']],[1,0]])
Z([[6],[[6],[[6],[[7],[3,'tab']],[3,'intro']],[3,'notices']],[3,'length']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'videoStatus']],[1,0]],[[7],[3,'infoVideoUrl']]])
Z([[2,'&&'],[[7],[3,'isBookOrDisk']],[[6],[[6],[[6],[[7],[3,'tab']],[3,'intro']],[3,'contents']],[3,'length']]])
Z([3,'section'])
Z([[6],[[6],[[7],[3,'tab']],[3,'intro']],[3,'contents']])
Z([3,'title'])
Z(z[5])
Z([[6],[[6],[[6],[[7],[3,'tab']],[3,'intro']],[3,'images']],[3,'length']])
Z(z[5])
Z([[6],[[6],[[7],[3,'tab']],[3,'intro']],[3,'tips']])
Z([3,'section_specs'])
Z([[2,'!='],[[6],[[7],[3,'tab']],[3,'index']],[1,1]])
Z([[6],[[6],[[7],[3,'tab']],[3,'specs']],[3,'tips']])
Z([[6],[[6],[[7],[3,'tab']],[3,'specs']],[3,'packInfo']])
Z([[6],[[6],[[6],[[7],[3,'tab']],[3,'specs']],[3,'specific']],[3,'length']])
Z([[6],[[6],[[7],[3,'tab']],[3,'specs']],[3,'specific']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'section_service'])
Z([[2,'!='],[[6],[[7],[3,'tab']],[3,'index']],[1,2]])
Z([[6],[[6],[[7],[3,'tab']],[3,'service']],[3,'content']])
Z([[7],[3,'isZiying']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_1=true;
var x=['./pages/aditem/components/specific/specific.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_1_1()
var bO=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oP=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,4,e,s,gg)){xQ.wxVkey=1
var cT=_v()
_(xQ,cT)
if(_oz(z,5,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,6,e,s,gg)){oR.wxVkey=1
var hU=_v()
_(oR,hU)
var oV=function(oX,cW,lY,gg){
var t1=_v()
_(lY,t1)
if(_oz(z,10,oX,cW,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return lY
}
hU.wxXCkey=2
_2z(z,8,oV,e,s,gg,hU,'section','index','title')
}
else if(_oz(z,11,e,s,gg)){oR.wxVkey=2
var e2=_v()
_(oR,e2)
if(_oz(z,12,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,13,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,oP)
var b3=_mz(z,'view',['class',14,'hidden',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,16,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,17,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,18,e,s,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
if(_oz(z,20,o0,h9,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
return cAB
}
f7.wxXCkey=2
_2z(z,19,c8,e,s,gg,f7,'item','index','')
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
_(bO,b3)
var aDB=_mz(z,'view',['class',21,'hidden',1],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,23,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,24,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(bO,aDB)
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/aditem/components/specific/specific.wxml'] = [$gwx42_XC_1, './pages/aditem/components/specific/specific.wxml'];else __wxAppCode__['pages/aditem/components/specific/specific.wxml'] = $gwx42_XC_1( './pages/aditem/components/specific/specific.wxml' );
	;__wxRoute = "pages/aditem/components/specific/specific";__wxRouteBegin = true;__wxAppCurrentFile__="pages/aditem/components/specific/specific.js";define("pages/aditem/components/specific/specific.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=require("../../../../bases/component"),i=require("./api");new e.JDComponent({properties:{isJx:Boolean,skuId:{type:String,observer:"init"},skuType:String,slideImages:Array,category:String,globalType:String,description:String,isZiying:Boolean,isPlus:Boolean,skuItem:Object,expAttr:Object,tempStyle:String,videoStatus:Number,infoVideoUrl:String},data:{isBookOrDisk:!1,tab:{index:0,intro:{tips:"努力加载中...",contents:[],notices:[],images:[]},specs:{tips:"努力加载中...",packInfo:"",specific:[]},service:{content:""},minHeight:0,loadedImgCount:0}},ready:function(){var t=this;wx.getSystemInfo({success:function(e){e.windowHeight&&t.setData({"tab.minHeight":e.windowHeight-60+"px"})}})},methods:{init:function(){var t=this.data,e=t.skuId,i=t.skuType,a=t.slideImages,n=t.category,s=t.globalType,r=t.description,o=t.isPlus,c=t.skuItem,h=t.expAttr;this.imageSizeInfo||(this.imageSizeInfo={}),this.renderSpecific(e,i,c,h),this.renderDetailContent({skuId:e,skuType:i,slideImages:a,category:n,globalType:s,description:r,isPlus:o})},switchTab:function(t){var e=t.currentTarget.dataset.tab;switch(e){case 0:this.$report("DETAIL_TAB_INTRO");break;case 1:this.$report("DETAIL_TAB_SPECS");break;case 2:this.$report("DETAIL_TAB_AFTER_SALE")}this.setData({"tab.index":e})},renderSpecific:function(t,e,a,n){var s=this;i.getSpec(t,e,a,n,function(e,i){e?console.log("^^^^^^ 商详-包装清单、商品参数拉取失败",e):s.setData({"tab.specs.packInfo":i.packInfo,"tab.specs.specific":i.specific.slice(),"tab.service.content":i.afterSale});var a=s.data.tab.specs.specific;a.push({title:a.length?"其他":"",content:[["商品编号",t]]}),s.setData({"tab.specs.specific":a,"tab.specs.tips":""})})},renderDetailContent:function(t){var e=this,a=t.skuId,n=t.skuType,s=t.slideImages,r=t.category,o=t.globalType,c=t.description,h=t.isPlus;r&&o&&i.getGlobalNotice(r,o).then(function(t){var i=[];t.forEach(function(t){t.forEach(function(t){t=e.helper.getImg(t),i.push(t)})}),i=i.map(function(t,i){var a=e.helper.getImg(t),n=e.imageSizeInfo[a]||{};return{url:a,width:n.width?n.width+"rpx":0,height:n.height?n.height+"rpx":0}}),e.setData({"tab.intro.notices":i})}).catch(function(t){}),this.setData({"tab.loadedImgCount":0}),i.getInfo(a,n,c,h).then(function(t){e.setData({isBookOrDisk:"2"==n||"3"==n});var i=[];t&&t.length?e.data.isBookOrDisk?(t.forEach(function(t){t.content.forEach(function(t){"image"==t.type&&(i.push(t.value),t.imgIdx=i.length-1)})}),e.setData({"tab.intro.contents":t})):i=t:i=s.slice(),i=i.map(function(t,i){var a=e.helper.getImg(t),n=e.imageSizeInfo[a]||{};return{url:a,width:n.width?n.width+"rpx":0,height:n.height?n.height+"rpx":0}}),e.setData({"tab.intro.images":i,"tab.intro.tips":""})}).catch(function(t){var i=s.map(function(t,i){var a=e.helper.getImg(t),n=e.imageSizeInfo[a]||{};return{url:a,width:n.width?n.width+"rpx":0,height:n.height?n.height+"rpx":0}});e.setData({"tab.intro.images":i,"tab.intro.tips":""})})},imageDidLoad:function(e){var i=e.target.dataset.idx,a=e.target.dataset.src,n=e.target.dataset.type,s=e.detail.width,r=e.detail.height;if(s>400){var o;this.imageSizeInfo[a]={width:750,height:Math.round(750*r/s)},this.setData((o={},t(o,"tab.intro."+n+"["+i+"].url",a),t(o,"tab.intro."+n+"["+i+"].width",this.imageSizeInfo[a].width+"rpx"),t(o,"tab.intro."+n+"["+i+"].height",this.imageSizeInfo[a].height+"rpx"),o))}this.setData({"tab.loadedImgCount":this.data.tab.loadedImgCount+1}),this.data.tab.intro.images&&this.data.tab.loadedImgCount==this.data.tab.intro.images.length&&this.triggerEvent("allImgLoaded")},infoVideoClick:function(){this.triggerEvent("infoVideoClick")},loadVideoErr:function(){this.triggerEvent("loadVideoErr")}}});
},{isPage:false,isComponent:true,currentFile:'pages/aditem/components/specific/specific.js'});require("pages/aditem/components/specific/specific.js");$gwx42_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_2 || [];
function gz$gwx42_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([a,[3,'top: -'],[[7],[3,'recordTop']],[3,'px']])
Z([[7],[3,'jd_logo_show']])
Z([3,'7'])
Z([3,'wxappWqdeal'])
Z([[6],[[7],[3,'info']],[3,'skuId']])
Z([1,false])
Z([3,'show_area'])
Z([3,'cover'])
Z([3,'onSwiperChange'])
Z([1,true])
Z([3,'inner'])
Z([[7],[3,'slideIdx']])
Z(z[6])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isvideoPlay']],[[2,'=='],[[7],[3,'video_status']],[1,0]]],[[7],[3,'mainVideo_url']]])
Z([3,'voice_icon'])
Z([[7],[3,'ismuted']])
Z([[2,'!'],[[7],[3,'ismuted']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]],[[7],[3,'video_dots']]])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]],[[2,'!='],[[7],[3,'slideIdx']],[1,0]]],[[2,'!'],[[7],[3,'video_dots']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isvideoPlay']]],[[2,'=='],[[7],[3,'video_status']],[1,0]]],[[7],[3,'mainVideo_url']]],[[2,'=='],[[7],[3,'slideIdx']],[1,0]]])
Z([3,'price_wrap'])
Z([3,'price_show'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'info']],[3,'delPriceSale']]],[[2,'!='],[[6],[[7],[3,'info']],[3,'price1']],[1,'暂无定价']]])
Z([[2,'!='],[[6],[[7],[3,'info']],[3,'price1']],[1,'暂无定价']])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'price1']],[1,'暂无定价']])
Z([[6],[[7],[3,'info']],[3,'delPriceSale']])
Z([[2,'&&'],[[2,'&&'],[[12],[[7],[3,'getConfig']],[[5],[[5],[[7],[3,'lpcfgMessage']]],[1,1]]],[[2,'>='],[[6],[[7],[3,'info']],[3,'goodComment']],[1,200]]],[[2,'<='],[[6],[[7],[3,'info']],[3,'goodComment']],[1,9990000]]])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[12],[[7],[3,'getConfig']],[[5],[[5],[[7],[3,'lpcfgMessage']]],[1,1]]]],[[2,'<'],[[6],[[7],[3,'info']],[3,'goodComment']],[1,200]]],[[2,'>'],[[6],[[7],[3,'info']],[3,'goodComment']],[1,9990000]]])
Z([[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]])
Z([3,'de_fn'])
Z([3,'fn_wrap'])
Z([[2,'&&'],[[12],[[7],[3,'getConfig']],[[5],[[5],[[7],[3,'lpcfgMessage']]],[1,0]]],[[2,'>='],[[6],[[7],[3,'info']],[3,'Sales']],[1,500]]])
Z(z[32])
Z([[2,'>='],[[6],[[7],[3,'info']],[3,'Sales']],[1,10000]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'service']],[[2,'>'],[[6],[[6],[[7],[3,'info']],[3,'service']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'info']],[3,'skuType']])
Z([3,'allImgLoaded'])
Z([3,'infoVideoClick'])
Z([3,'loadVideoErr'])
Z([[6],[[6],[[7],[3,'info']],[3,'category']],[1,0]])
Z([3,'Specific Jrolling'])
Z([[6],[[7],[3,'info']],[3,'description']])
Z([[7],[3,'expAttr']])
Z([[2,'||'],[[6],[[6],[[7],[3,'info']],[3,'spAttr']],[3,'isOverseaPurchase']],[1,'0']])
Z([3,'specific'])
Z([[7],[3,'infoVideo_url']])
Z([[6],[[7],[3,'info']],[3,'isPlus']])
Z(z[5])
Z([[7],[3,'info']])
Z(z[36])
Z([[6],[[7],[3,'info']],[3,'images']])
Z([[7],[3,'specificStyle']])
Z([[7],[3,'video_status']])
Z([3,'deal_info_body'])
Z([3,'sku_info info_block'])
Z([3,'base_info'])
Z([3,'baseInfo'])
Z([[2,'&&'],[[7],[3,'slideImages']],[[2,'>'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,0]]])
Z(z[26])
Z([[7],[3,'skuProps']])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'value']],[3,'length']],[1,1]])
Z([3,'_index'])
Z([3,'_item'])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[7],[3,'_item']])
Z([3,'user-info info_block'])
Z([[2,'||'],[[6],[[7],[3,'info']],[3,'isZiying']],[[2,'&&'],[[6],[[7],[3,'info']],[3,'goodsFlag']],[[6],[[6],[[7],[3,'info']],[3,'goodsFlag']],[3,'JDexpress']]]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'freight']],[[6],[[6],[[7],[3,'info']],[3,'freight']],[3,'dcashDesc']]])
Z([3,'payTypeChange'])
Z([3,'info_paytype'])
Z([[7],[3,'pay_wx']])
Z([[7],[3,'pay_default']])
Z([[7],[3,'showAgreeCheckbox']])
Z(z[56])
Z(z[58])
Z(z[26])
Z([[7],[3,'addressList']])
Z([[7],[3,'adid']])
Z([[7],[3,'addressId']])
Z([3,'closeAddressLayer'])
Z([3,'switchAddressNew'])
Z([[7],[3,'showAddressLayerFlag']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'loginLayerData']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_2=true;
var x=['./pages/aditem/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_2_1()
var oHB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xIB=e_[x[0]].i
var oJB=_v()
_(oHB,oJB)
if(_oz(z,2,e,s,gg)){oJB.wxVkey=1
}
var cLB=_mz(z,'Adpacket',['bussinessId',3,'identityName',1,'skuId',2,'useExp',3],[],e,s,gg)
_(oHB,cLB)
var hMB=_n('view')
_rz(z,hMB,'class',7,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',8,e,s,gg)
var tSB=_mz(z,'swiper',['bindchange',9,'circular',1,'class',2,'current',3,'indicatorDots',4],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,14,e,s,gg)){eTB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',15,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,16,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,17,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(eTB,bUB)
}
eTB.wxXCkey=1
_(cOB,tSB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,18,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,19,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,20,e,s,gg)){aRB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
aRB.wxXCkey=1
_(hMB,cOB)
var oXB=_n('view')
_rz(z,oXB,'class',21,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',22,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,23,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,24,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,25,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(h1B,l5B)
if(_oz(z,26,e,s,gg)){l5B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
o4B.wxXCkey=1
l5B.wxXCkey=1
_(oXB,h1B)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,27,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,28,e,s,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(hMB,oXB)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,29,e,s,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
_(oHB,hMB)
var a6B=_n('view')
_rz(z,a6B,'class',30,e,s,gg)
var e8B=_n('view')
_rz(z,e8B,'class',31,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,32,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,33,e,s,gg)){o0B.wxVkey=1
var xAC=_v()
_(o0B,xAC)
if(_oz(z,34,e,s,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(a6B,e8B)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,35,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(oHB,a6B)
var fKB=_v()
_(oHB,fKB)
if(_oz(z,36,e,s,gg)){fKB.wxVkey=1
var oBC=_mz(z,'Specific',['bindallImgLoaded',37,'bindinfoVideoClick',1,'bindloadVideoErr',2,'category',3,'class',4,'description',5,'expAttr',6,'globalType',7,'id',8,'infoVideoUrl',9,'isPlus',10,'skuId',11,'skuItem',12,'skuType',13,'slideImages',14,'tempStyle',15,'videoStatus',16],[],e,s,gg)
_(fKB,oBC)
}
var fCC=_n('view')
_rz(z,fCC,'class',54,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',55,e,s,gg)
var oFC=_mz(z,'view',['class',56,'id',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,58,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,59,e,s,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
_(hEC,oFC)
var lIC=_v()
_(hEC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_v()
_(bMC,xOC)
if(_oz(z,61,eLC,tKC,gg)){xOC.wxVkey=1
var oPC=_v()
_(xOC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,65,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,64,fQC,eLC,tKC,gg,oPC,'_item','_index','')
}
xOC.wxXCkey=1
return bMC
}
lIC.wxXCkey=2
_2z(z,60,aJC,e,s,gg,lIC,'item','index','')
_(fCC,hEC)
var lWC=_n('view')
_rz(z,lWC,'class',66,e,s,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,67,e,s,gg)){aXC.wxVkey=1
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,68,e,s,gg)){tYC.wxVkey=1
}
aXC.wxXCkey=1
tYC.wxXCkey=1
_(fCC,lWC)
var eZC=_mz(z,'radio-group',['bindchange',69,'class',1],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,71,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,72,e,s,gg)){o2C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
_(fCC,eZC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,73,e,s,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
_(oHB,fCC)
var x3C=_n('view')
_rz(z,x3C,'class',74,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,75,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,76,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(oHB,x3C)
var c6C=_mz(z,'AddressLayer',['loadAddressList',-1,'addressList',77,'adid',1,'areaid',2,'bind:closeAddress',3,'bind:switchAddress',4,'showAddressLayerFlag',5],[],e,s,gg)
_(oHB,c6C)
_ai(xIB,x[1],e_,x[0],308,6)
var h7C=_v()
_(oHB,h7C)
var o8C=_oz(z,84,e,s,gg)
var c9C=_gd(x[0],o8C,e_,d_)
if(c9C){
var o0C=_1z(z,83,e,s,gg) || {}
var cur_globalf=gg.f
h7C.wxXCkey=3
c9C(o0C,o0C,h7C,gg)
gg.f=cur_globalf
}
else _w(o8C,x[0],309,18)
var lAD=_n('login-layer')
_rz(z,lAD,'loginLayerData',85,e,s,gg)
_(oHB,lAD)
oJB.wxXCkey=1
fKB.wxXCkey=1
fKB.wxXCkey=3
xIB.pop()
_(r,oHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/aditem/index.wxml'] = [$gwx42_XC_2, './pages/aditem/index.wxml'];else __wxAppCode__['pages/aditem/index.wxml'] = $gwx42_XC_2( './pages/aditem/index.wxml' );
	;__wxRoute = "pages/aditem/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/aditem/index.js";define("pages/aditem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function a(e,t){if(null==e)return!0;var a=parseInt(e,16);return!(""!=e&&!isNaN(a))||((2==t||3==t)&&0!=!(4&a)&&0!=!(8&a)||0!=(a&1<<t))}!function(e){e&&e.__esModule}(require("./init.js"));var r=require("./item_bean.js"),i=e(require("./api.js")),s=require("./elk.js"),o=(require("@base/url"),e(require("../../common/fe_helper.js"))),n=e(require("../../common/toast/toast.js")),d=require("../../common/img_loader/img_loader.js"),c=require("../../bases/page.js"),u=require("../../common/logger.js"),l=e(require("../../common/login/login.js")),p=e(require("../../common/localStorage.js")),h=e(require("../../common/cookie-v2/cookie")),f=(e(require("../../common/request/request.js")),e(require("../../common/user_info.js"))),g=e(require("../../models/pay/wechat_pay")),m=require("../../api/Ptag/Ptag_utils"),I=e(require("../../api/Ptag/Ptag_constants")),v=new u.Logger("广告商详 detail");wx.$pkgapp.onLaunch({query:{}}),wx.$pkgapp.onShow({query:{}});var k="wxapp_wqdeal_"+"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)}),y=new s.ElkReport({project:"wxapp_wqdeal",reportid:k}),D={NO_PRICE:"暂无定价",GOODS_NOT_EXIST:"该商品已被删除"},_="北京_朝阳区_管庄_",S="1_72_4137_0",x=new r.ItemBean,P=!1,w={BUY_JUMP:"7438.2.1",CUSTOM_SERVICE_CLICK:"7438.2.2",BUY_NOW_CLICK:"7438.2.3",MAIN_VIDEO_START:"7438.2.4",INFO_VIDEO_START:"7438.2.5"};new c.JDPage({data:{info:{},slideImages:[],slideIdx:0,scrollTop:0,recordTop:0,totPrice:0,btnsFixed:!0,baseInfoFixed:!1,hasChangeSku:!1,changeSkuLoc:0,specificStyle:"",adid:0,address:"",addressId:"",addressList:[],dcashDesc:"",dcashLineHeight:"50px",serviceQueryStr:"",currentSelect:"",skuProps:[],goodCommentNum:0,buyBtnName:"立即提交订单",priceCanBuy:!0,canSendHttp:!0,timesGetOrderInfo:0,curSku:"",withSticky:!1,marqueeFixed:!1,marqueeNowTime:0,orders:[],num:{value:1,limit:1,subEnabled:!1,addEnabled:!0},userInfo:{registered:1,imgcode:"",payType:0,name:"",phone:"",addrs:[],addrIds:[],addrDetail:"",agreeCheck:!0,addrType:0},errInfo:{phone:!1,name:!1,addr:!1,addrDetail:!1},delInfo:{phone:!1,name:!1,addr:!1,addrDetail:!1},loginLayerData:{hasImportLoginComponents:!0,isHideCloseLayerButton:!1},coverIndex:0,isvideoPlay:!1,ismuted:!0,video_dots:!0,mainVideo_url:"",infoVideo_url:"",video_status:-1,adskuid:"",adszsign:"",params:{},pay_default:!0,pay_wx:!0,marqueeBannerData:[],jd_logo_show:!0},onLoad:function(e){var t=this;setTimeout(function(){t.setData({jd_logo_show:!1})},5e3),y.elkreport({type:"pv"});var a=this;a.data.curSku=e.sku,a.data.curSku?(a.getItemInfo(a.data.curSku),a.imgLoader=new d.ImgLoader(a,a.imageOnLoad),wx.$pkgapp.afterLoginRunFuns.push(function(e){a.initAddrAndUserInfo()}),l.getLoginPromise().then(function(e){wx.$pkgapp.runLoginPromiseFun()}).catch(function(e){l.getLoginPromise(!0).then(function(e){wx.$pkgapp.runLoginPromiseFun()}).catch(function(e){wx.$pkgapp.runLoginPromiseFun(e)})}),e.lpcfg&&this.setData({lpcfgMessage:e.lpcfg}),this.setData({adskuid:e.sku,adszsign:e.adszsign||""}),this.onVideoLoad(e)):n.show({icon:n.ICON.WARNING,content:"参数错误",page:a})},initAddrAndUserInfo:function(){var e=this;e.initAddressWithoutFill(function(t){e.data.curSku&&!t&&e.getItemInfo(e.data.curSku)}),e.initUserInfo()},onShow:function(){wx.hideHomeButton&&wx.hideHomeButton(),this.skuLoading||this.initOrderMarquee(),this.data.timesGetOrderInfo>0&&this.initAddrAndUserInfo()},onHide:function(){this.marqueeTimer&&clearInterval(this.marqueeTimer)},onUnload:function(){this.marqueeTimer&&clearInterval(this.marqueeTimer),wx.$pkgapp.event.off("updateItemDetailAddr")},onShareAppMessage:function(e){return{title:"￥"+this.data.info.price+" | "+this.data.info.skuName}},onPageScroll:function(e){var t=this,a=wx.createSelectorQuery();if(a.select("#baseInfo").boundingClientRect(),a.selectViewport().boundingClientRect(),a.exec(function(a){var r=a[0]||{top:0},i=a[1]||{height:0};t.setData({btnsFixed:r.top>i.height,scrollTop:e.scrollTop})}),!this.data.withSticky&&this.data.orders.length>=5){var r=this.data.marqueeFixed,i=wx.$pkgapp.systemInfo.screenWidth||375;e.scrollTop>i&&!r?this.setData({marqueeFixed:!0}):e.scrollTop<=i&&r&&this.setData({marqueeFixed:!1})}},onSwiperChange:function(e){this.setData({slideIdx:e.detail.current}),0==e.detail.current?wx.createVideoContext("mainvedio",this).play():wx.createVideoContext("mainvedio",this).pause()},payTypeChange:function(e){this.setData({"userInfo.payType":e.detail.value})},changePayType:function(e){var t=e.currentTarget.dataset.type;this.setData({"userInfo.payType":t})},add:function(){this.doUpdateNum(+this.data.num.value+1)},sub:function(){this.doUpdateNum(+this.data.num.value-1)},updateNum:function(e){this.doUpdateNum(parseInt(e.detail.value)||1,!0)},doUpdateNum:function(e,t){var a=this.data.info.stock.rn,r=200,i=this.data.num.limit,s="";a>0&&(r=Math.min(r,a)),e<i?(e=i,i>1&&(s="该商品最少需购买"+i+"件")):e>r&&(e=r,s=200==r?"单款最多可买200件":"该商品最多可购买"+r+"件"),s&&t&&n.show({icon:n.ICON.WARNING,content:s,page:this}),this.setData({"num.value":"number"==typeof this.data.num.value?e+"":+e,"num.subEnabled":e>i,"num.addEnabled":e<r,totPrice:this.getPrice(x.price*e)}),this.updateCurrentSelect(),this.getorderinfo(),y.elkreport({id:"更新购买数量"})},changeSku:function(e){var a,r=this,i=e.currentTarget.dataset,s=i.idx,o=i.sku,d=i.name,c=i.val;if(o){var u=this.getCurrentSelect();c==u[d]&&(c="");var l=this.data.skuProps[s].current;this.setData((a={},t(a,"skuProps["+s+"].current",c),t(a,"hasChangeSku",!0),a)),wx.createSelectorQuery().select("#propertyDiv").boundingClientRect(function(e){r.setData({changeSkuLoc:e.top})}).exec(),wx.createSelectorQuery().select("#specific").boundingClientRect(function(e){r.setData({specificStyle:e.height?"overflow: hidden; height: "+e.height+"px":""})}).exec(),this.calcSkuForEachProp(),this.updateCurrentSelect(),u=this.getCurrentSelect(),1==o.split("|").length&&this.checkPropSelect(u)&&o!=this.data.info.skuId&&this.getItemInfo(o).then(function(e){r.setData({curSku:o}),r.getorderinfo()}).catch(function(e){n.show({icon:n.ICON.WARNING,content:e,page:r}),r.setData(t({},"skuProps["+s+"].current",l))}),y.elkreport({id:"切换SKU",sku:o}),this.onVideoLoad({sku:o})}},allImgLoaded:function(){var e=this;this.data.hasChangeSku&&(this.setData({specificStyle:""}),wx.nextTick(function(){e.scrollToBlock("propertyDiv",-e.data.changeSkuLoc,0)}))},calcSkuForEachProp:function(e){var a=this,r=this,i=this.data.skuProps.length?this.data.skuProps:e,s=this.getCurrentSelect(i);Array.isArray(i)&&(i.forEach(function(e){var i=[];e.value.forEach(function(o){var n={};Object.assign(n,s,t({},e.name,o));var d=r.getSpecifySku(n,a.colorSizeList);i.push(d.join("|"))}),e.sku=i,v.log("^^^^^^ 商详-计算sku",e.name,e.text,i)}),this.setData({skuProps:i}))},checkPropSelect:function(e){for(var t in e)if(!e[t])return!1;return!0},getCurrentSelect:function(e){var t={};return e||(e=this.data.skuProps),e.forEach(function(e){t[e.name]=e.current}),t},updateCurrentSelect:function(){var e=[];this.data.skuProps.forEach(function(t){t.current&&t.value.length>1&&e.push(t.current)}),e.push(this.data.num.value+"个"),this.setData({currentSelect:e.join("，")})},checkSku:function(){var e=this.getCurrentSelect();if(!this.checkPropSelect(e)){var t=[];return this.data.skuProps.forEach(function(a){e[a.name]||t.push(a.text.replace("选择",""))}),n.show({icon:n.ICON.WARNING,content:"请选择`"+t.join("/")+"`",page:this}),!1}return!0},imageOnLoad:function(e,t){t.src==this.data.info.images[0]&&this.setData({slideImages:this.data.info.images})},onSiledimgLoad:function(e){0!=e.currentTarget.dataset.ind||P||(this.speedMark(5).speedReport(),P=!0)},previewImage:function(){var e=this.data,t=e.slideImages,a=e.slideIdx,r=e.video_status,i=e.mainVideo_url,s=e.isvideoPlay,o=a,n=t.map(function(e){return e.replace(/(\/)(?:s\d+x\d+_)?(jfs\/)/,"$1$2").replace("n1/","img/")});n.length&&(s&&0==r&&i&&(o-=1),wx.previewImage({current:n[o],urls:n}))},gotoH5:function(e){var t=e.currentTarget.dataset,a=t.url,r=t.dind,i=t.venderid;r&&(m.PtagUtils.addPtag(1==r?I.AD_ITEM_DD_TOP:I.AD_ITEM_DD_FIXED),y.elkreport({id:"客服点击"})),i&&(m.PtagUtils.addPtag(I.AD_ITEM_VENDERLINK),y.elkreport({id:"资质入口点击"})),this.$goto("/pages/h5/index",{url:a})},back2top:function(){this.setData({scrollTop:0}),wx.pageScrollTo({scrollTop:0})},initUserInfo:function(){var e=this;p.get("ad_userinfo","").then(function(t){t&&(e.setData({userInfo:t}),1!=t.registered&&e.setData({"userInfo.agreeCheck":!!t.agchecked,buyBtnName:"注册并提交订单",showAgreeCheckbox:!0}))})},getItemInfo:function(e){var t=this,a=this;return new Promise(function(r,s){i.initItem({sku:e,areaid:S}).then(function(o){var n=o.body;if(a.speedMark(4),n.redirectToWqitem){var d={sku:e};v.log("跳转至WQ商详：",d),a.$goto("/pages/item/detail/detail",d,"redirectTo")}if(n.errcode&&"20160304"==n.errcode)return s(D.GOODS_NOT_EXIST);try{x=a.getItemData(n)}catch(e){return s(D.GOODS_NOT_EXIST)}x&&(a.initItemInfo(!0),i.getpromoteinfo({venderId:x.venderID.toString()||"",mqBannerSize:20,skuIds:[x.skuId],strategy:135,areaCode:[19,1607,3155,0],clientType:9}).then(function(e){console.log("getbanner",e);var a=0,r=1,i=0,s=e.marqueeBanner||[];try{a=e.skuInfo[0].salesNum,r=0,i=e.skuInfo[0].goodCommentNum}catch(e){console.log(e)}t.setData({marqueeBannerData:s}),t.isSwitchingSku||t.initOrderMarquee(),t.getSales({itemSales_status:r,sales:a}),t.getGoodItems({goodCommentCount:i})})),r()}).catch(function(e){return s(e)})})},initItemInfo:function(e){x.images=(x.images||[]).map(function(e){return o.getImg(e,750).replace("img/","n1/")}),e?this.setData({info:x,slideImages:x.images}):this.setData({info:x,slideImages:x.images,slideIdx:0}),this.data.slideImages.length&&this.imgLoader.load(x.images[0]),this.calcSkuForEachProp(x.props),this.updateCurrentSelect(),this.updatePrice(),this.updateStock()},initOrderMarquee:function(){var e=this,t=this.data.marqueeBannerData;t.length<5||(this.setData({orders:t.slice(0,20),withSticky:void 0!==wx.$pkgapp.systemInfo.platform&&"android"!==wx.$pkgapp.systemInfo.platform,marqueeNowTime:Date.now()}),this.marqueeTimer&&clearInterval(this.marqueeTimer),this.marqueeTimer=setInterval(function(){e.setData({marqueeNowTime:Date.now()})},6e4))},updatePrice:function(){var e=this;i.getprice({skuids:x.skuId}).then(function(t){var a=t.body.priceMap;a[0].p&&(x.price=e.getPrice(a[0].p),x.marketPrice=e.getPrice(a[0].m),x.skuPrice=a[0].p),e.setData({"info.price":x.price||"","info.price1":x.price.toString().split(".")[0],"info.price2":"."+(x.price.toString().split(".")[1]||""),totPrice:e.getPrice(x.price*e.data.num.value)})}).catch(function(e){return Promise.reject(e)})},getSales:function(e){var t=this;0==e.itemSales_status&&(t.setData({"info.Sales":e.sales}),e.sales>=500&&(e.sales<1e3?t.setData({"info.Sales_show":100*Math.floor(e.sales/100)}):e.sales>=1e3&&e.sales<1e4?t.setData({"info.Sales_show":1e3*Math.floor(e.sales/1e3)}):e.sales>=1e4&&e.sales<1e5?t.setData({"info.Sales_show":Math.floor(e.sales/1e4)+"."+Math.floor((e.sales-1e4*Math.floor(e.sales/1e4))/1e3)}):e.sales>=1e5&&e.sales<99e4?t.setData({"info.Sales_show":Math.floor(e.sales/1e4)}):e.sales>=99e4&&t.setData({"info.Sales_show":99})))},getGoodItems:function(e){var t=this;if(t.isPositiveInteger(e.goodCommentCount)){var a=e.goodCommentCount;t.setData({"info.goodComment":a}),a>=1e4?t.setData({"info.goodCommentWord1":"累计好评数超过","info.goodCommentWord2":Math.floor(a/1e4),"info.goodCommentWord3":"万"}):t.setData({"info.goodCommentWord1":"累计好评数超过","info.goodCommentWord2":100*Math.floor(a/100),"info.goodCommentWord3":""})}else t.setData({"info.goodComment":0})},isPositiveInteger:function(e){return/^[0-9]+$/.test(e)},updateStock:function(){var e=this,t=i.getAreaId();t.split("_").length<4&&(t+="_0"),i.getStock({skuId:x.skuId,venderId:x.venderID,cat:x.category.join(","),area:t,extraParam:'{"originid":"3"}',buyNum:e.data.num.value,ch:"5",callback:"getStockCallback",t:Math.random()+""}).then(function(t){var a=i.fixBody(t.body);if(a.stock){x.stock=a.stock,"34"==x.stock.StockState||"0"==x.stock.StockState?(x.canBuy=!1,x.tipsContent="无货，或此商品不支持配送至该地址",e.data.hasChangeSku&&e.showComTips("暂无库存，请选择其他组合")):(x.stock.StockState,x.canBuy=!0,x.tipsContent="");var r=[];e.setServiceArea(x.stock,r),x.service=r,x.freight={};var s="";x.stock.dcashDesc&&(s=x.stock.dcashDesc),x.freight.state=e.delHtmlTag(x.stock.StockStateName),x.freight.dcashDesc=e.delHtmlTag(s),x.freight.serviceInfo="36"==x.stock.StockState?void 0:e.delHtmlTag(x.stock.promiseResult?x.stock.promiseResult.replace(/。$/gi,""):""),x.freight.weightValue=x.stock.weightValue,e.setData({"info.stock.rn":x.stock.rn,"info.canBuy":x.canBuy,"info.tipsContent":x.tipsContent,"info.freight":x.freight,"info.service":x.service,serviceQueryStr:o.querystring({d:JSON.stringify(x.service)})}),wx.createSelectorQuery().select("#postDesc").boundingClientRect(function(t){t&&(t.width<220?e.setData({dcashLineHeight:"50px"}):e.setData({dcashLineHeight:"25px"}))}).exec()}}).catch(function(e){return Promise.reject(e)})},setServiceArea:function(e,t){if(e){var a="",r="";if(x.shopId=e.self_D?e.self_D.id:e.D?e.D.id:"",e.shortTitle&&e.serviceInfo)r=e.shortTitle;else{e.serviceInfo&&(a=e.serviceInfo.replace(/<.*?>/gi,""));var i=a.split(/,|，/),s=(i[0]||"").replace(/^\s+|\s+$/g,"").replace(/\s+/g,""),o=(i[1]||"").replace(/^\s+|\s+$/g,""),n="",d=x.isZiying||e.D&&1==e.D.type||1==e.isJDexpress;if(x.venderID){n=(e.self_D||e.D||{vender:"京东"}).vender;e.self_D?e.self_D.id:e.D&&e.D.id;this.setData({"info.venderName":n,"info.venderID":x.venderID,"info.venderurl":"https://shop.m.jd.com/shop/home?venderId="+x.venderID})}x&&x.spAttr&&"1"==x.spAttr.factoryShip?r=1==e.isJDexpress?"厂商发货京东配送":"厂商发货配送":x.isZiying||d||~s.indexOf("京东")&&-1===s.indexOf(n)?(x.venderID&&!/^(并| )?提供/.test(o)||(r="京东发货&售后"),~o.indexOf(n)&&(r="京东发货&商家售后")):~s.indexOf(n)&&(r="商家发货&"+(~o.indexOf("京东")?"京东":"")+"售后")}(r=r||"发货&售后")&&this.addServerItem(t,r,this.delHtmlTag(a),!0),1!==e.stockv1&&e.promiseYX&&e.promiseYX.showName&&e.promiseYX.iconTip&&e.promiseYX.iconSrc&&!~e.promiseYX.showName.indexOf("不支持")&&/(7|七)天/.test(e.promiseYX.showName)&&this.addServerItem(t,e.promiseYX.showName,"",!0);for(var c=e.ir||[],u={},l={service_noreturn:"七天退货",pop_PaymentCod:"货到付款",appliances_PaymenCod:"货到付款"},p=0,h=c.length;p<h;p++)"service_noreturn"!=(u=c[p]).iconCode&&"pop_PaymentCod"!=u.iconCode&&"appliances_PaymenCod"!=u.iconCode||(u.title=l[u.iconCode]||u.showName,u.disabled="","service_noreturn"==u.iconCode&&(u.disabled="disabled"),this.addServerItem(t,u.title,"",!0))}},addServerItem:function(e,t,a,r,i){var s={};s.name=t,s.value=a,s.iconState=r,i?e.unshift(s):e.push(s)},initAddressWithoutFill:function(e){var t=this;this.getAddressList().then(function(a){t.setData({addressList:a.list}),t.data.addressList.length?(e&&e(!0),t.setDefaultAddr(e)):e&&e(!1)}).catch(function(t){e&&e(!1)})},getAddressList:function(){var e=this,t=[];t.push({skuid:e.data.curSku,num:parseInt(e.data.num.value)});var a=this.data.userInfo.addrIds,r=this.data.userInfo.addrs,s=[],o=a[0]||0,n=a[1]||0,d=a[2]||0,c=a[3]||0;s.push({aid:parseInt(e.data.adid),provinceid:parseInt(o),cityid:parseInt(n),countyid:parseInt(d),townid:parseInt(c),addrdetail:e.data.userInfo.addrDetail,addrfull:r.join("")+e.data.userInfo.addrDetail,mobile:/\*/.test(e.data.userInfo.phone)?"":e.data.userInfo.phone,name:e.data.userInfo.name,jdaddrid:o+"-"+n+"-"+d+"-"+c});var u={reportid:k,products:t,adskuid:e.data.adskuid,adszsign:e.data.adszsign,env:6,address:s};return i.getAddressListAPI(u).then(function(e){return{list:e.body.list}})},setDefaultAddr:function(){var e=h.getCookie("wq_addr"),t=this.data.adid;if(e){var a=e.split("|");t=a[0]}var r=this.data.addressList,i=null;r.length>0&&(i=r[0],t&&"0"!==t&&(i=r.find(function(e){return e.adid===t})||i),t=i.adid&&0!=i.adid?i.adid:t),this.setData({adid:t}),i&&this.setData({"userInfo.name":i.name,"userInfo.phone":i.mobile}),this.switchAddress({detail:t})},initAddress:function(){function e(){d=i.getAddressDesc().replace(/_/g," "),n=i.getAreaId(),c=i.getAddressId();var e=d.split(" "),t=n.split("_");this.setData({address:d,addressId:n,adid:c,"userInfo.addrType":0,"userInfo.addrDetail":"","userInfo.addrs":e,"userInfo.addrIds":t})}var t=this,a=h.getCookie("wq_addr"),r="";if(a){var s=a.split("|");_=s[2],S=s[1],r=s[0]}else{var o=[0,S,_,""].join("|");f.updateAddress({jdaddrid:S,jdaddrname:_,wq_addr:o})}var n=void 0,d=void 0,c=void 0;this.getAddressList().then(function(a){var i=a.list;if(0!=r){for(var s=0;s<i.length;s++)if(i[s].adid==r){var o=i[s];d=o.addrfull,n=[o.provinceId,o.cityId,o.countyId,o.townId].join("_"),c=r,t.setData({address:d,addressId:n,adid:c,"userInfo.name":o.name,"userInfo.phone":o.mobile,"userInfo.addrType":1,"userInfo.addrDetail":o.addrdetail,"userInfo.addrs":[o.provinceName,o.cityName,o.countyName,o.townName],"userInfo.addrIds":[o.provinceId,o.cityId,o.countyId,o.townId]})}d||e.call(t)}else e.call(t);t.setData({addressList:a.list})}).catch(function(a){e.call(t)})},showAddressLayer:function(e){var t=this,a=wx.createSelectorQuery();a.selectViewport().scrollOffset(),a.exec(function(e){var a=e[0].scrollTop;t.setData({showAddressLayerFlag:!0,showLayer:!0,recordTop:a})})},closeAddressLayer:function(e){this.setData({showAddressLayerFlag:!1,showLayer:!1}),wx.pageScrollTo({scrollTop:this.data.recordTop,duration:0})},switchAddress:function(e){for(var t=e.detail,a=this.data.addressList,r=0;r<a.length;r++)if(a[r].adid==t){var i=a[r],s=[i.provinceName,i.cityName,i.countyName,i.townName].join(""),o=[i.provinceId,i.cityId,i.countyId,i.townId].join("_"),n=t;this.setData({address:s,addressId:o,adid:n,"userInfo.name":i.name,"userInfo.phone":i.mobile,"userInfo.addrType":1,"userInfo.addrDetail":i.addrdetail,"userInfo.addrs":[i.provinceName,i.cityName,i.countyName,i.townName],"userInfo.addrIds":[i.provinceId,i.cityId,i.countyId,i.townId]}),this.getItemInfo(this.data.curSku),this.getorderinfo()}this.setData({"errInfo.addr":!1,"errInfo.addrDetail":!1})},switchAddressNew:function(e){var t=e.detail,a=t.adid;if(a)this.switchAddress({detail:a});else{var r=t.areaName.split("_"),i=t.areaId.split("_"),s=r.join(""),o=t.areaId;this.setData({address:s,addressId:o,"userInfo.addrType":0,"userInfo.addrDetail":"","userInfo.addrs":r,"userInfo.addrIds":i})}},gotoCS:function(){m.PtagUtils.addPtag(w.CUSTOM_SERVICE_CLICK),y.elkreport({id:"客服点击"});var e=h.getCookie("wq_uin"),t=x.skuId;this.$goto("/pages/h5/index",{url:"https://wi.jd.com/fcgi-bin/item_chat?sku="+t+"&pin=uin_"+e})},clearInput:function(e){var t=this;console.log(1);var a=e.currentTarget.dataset.name;setTimeout(function(){t.data.userInfo[a]="",t.setData({userInfo:t.data.userInfo})},200)},inputFocus:function(e){console.log(2);var t=e.currentTarget.dataset.name;this.data.delInfo[t]=!0,this.data.errInfo[t]=!1,this.setData({delInfo:this.data.delInfo,errInfo:this.data.errInfo}),"phone"==t&&/\*/.test(this.data.userInfo.phone)&&this.setData({"userInfo.phone":""})},inputBlur:function(e){console.log(3);var t=e.currentTarget.dataset.name,a=e.detail.value;this.data.delInfo[t]=!1,this.data.userInfo[t]=a,this.setData({delInfo:this.data.delInfo,userInfo:this.data.userInfo}),this.getorderinfo()},gotoBuy:function(e){var t=e.currentTarget.dataset.ind;if(m.PtagUtils.addPtag(0==t?I.AD_ITEM_BUY_TOP:1==t?I.AD_ITEM_BUY_FIXED:1==this.data.userInfo.payType?I.AD_ITEM_PAY_HF_ORDER:I.AD_ITEM_PAY_WX_ORDER),x.canBuy&&this.data.priceCanBuy){var a=this;this.isInDealInfoBlock(0,function(e){e.mark?a.checkUserForm(function(e){e?l.getLoginPromise().then(function(e){0==e&&a.submitNewOrder()}).catch(function(e){a.showComTips("登录出错，请稍后再试")}):m.PtagUtils.addPtag(1==a.data.userInfo.payType?I.AD_ITEM_PAY_HF_NOTINFO:I.AD_ITEM_PAY_WX_NOTINFO)}):(wx.pageScrollTo({scrollTop:e.top}),y.elkreport({id:"立即购买"}))})}},isInDealInfoBlock:function(e,t){var a=this,r=wx.createSelectorQuery();r.select("#dealInfoBlock").boundingClientRect(),r.selectViewport().scrollOffset(),r.exec(function(r){var i=r[0].top,s=r[1].scrollTop;t&&t({mark:a.data.scrollTop>=i+s+(e||0),top:i+s})})},scrollToBlock:function(e,t,a){var r=wx.createSelectorQuery();r.select("#"+e).boundingClientRect(),r.selectViewport().scrollOffset(),r.exec(function(e){var r=e[0].top+e[1].scrollTop+(t||0);wx.pageScrollTo({scrollTop:r,duration:a})})},getorderinfo:function(){var e=this;e.setData({timesGetOrderInfo:2});var t=[];t.push({skuid:e.data.curSku,num:parseInt(e.data.num.value)});var r=this.data.userInfo.addrIds,s=this.data.userInfo.addrs,o=[],n=r[0]||0,d=r[1]||0,c=r[2]||0,u=r[3]||0;o.push({aid:parseInt(e.data.adid),provinceid:parseInt(n),cityid:parseInt(d),countyid:parseInt(c),townid:parseInt(u),addrdetail:e.data.userInfo.addrDetail,addrfull:s.join("")+e.data.userInfo.addrDetail,mobile:/\*/.test(e.data.userInfo.phone)?"":e.data.userInfo.phone,name:e.data.userInfo.name,jdaddrid:n+"-"+d+"-"+c+"-"+u});var l={reportid:k,products:t,adskuid:e.data.adskuid,adszsign:e.data.adszsign,env:6,address:o};console.log(l),e.setData({params:l}),i.getorderinfo(l).then(function(t){var r=t.body;e.setData({pay_default:!1}),r.payment&&r.payment.forEach(function(t){"1"==t.paymentid&&(a(e.data.lpcfgMessage,3)&&e.setData({pay_default:!0}),a(e.data.lpcfgMessage,2)||(e.setData({pay_wx:!1,pay_default:!0}),e.setData({"userInfo.payType":1})))})}).catch(function(e){Promise.reject(e)})},submitNewOrder:function(){var e=this,t=this.data.params;t.paytype=0==this.data.userInfo.payType?1:2,t.itemurl="",e.data.canSendHttp&&(y.elkreport({id:"立即提交订单"}),e.setData({canSendHttp:!1}),i.submitorder(t).then(function(t){var a=t.body;if(0!=a.errCode){e.setData({canSendHttp:!0});var r={sku:e.data.curSku,num:e.data.num.value};x.spAttr.isOverseaPurchase>0&&(r.category="global"),m.PtagUtils.addPtag(1==e.data.userInfo.payType?I.AD_ITEM_PAY_HF_INFOERR:I.AD_ITEM_PAY_WX_INFOERR),e.$goto("/pages/pay/index/index",r,{forceOriginalParams:!0})}else switch(parseInt(e.data.userInfo.payType,10)){case 0:e.wechatPay(a);break;case 1:e.setData({canSendHttp:!0}),e.$goto("/pages/pay_second/done/done",{type:"ad",dealId:a.dealId,venderId:x.venderID||"",shopId:""|x.shopId},{forceOriginalParams:!0})}}).catch(function(e){Promise.reject(e)}))},wechatPay:function(e){if(e&&e.dealId){var t=this,a=e.dealId;g.requestPay("applet_C1LicPUd",a,function(e,r){t.setData({canSendHttp:!0}),e?t.$goto("/pages/order/detail/detail",{id:a},{forceOriginalParams:!0}):t.$goto("/pages/pay_second/done/done",{type:"ad",dealId:a,venderId:x.venderID||"",shopId:""|x.shopId},{forceOriginalParams:!0})})}},showComTips:function(e){n.show({icon:n.ICON.WARNING,content:e,page:this})},checkUserForm:function(e){var t=this;return t.data.curSku&&this.checkSku()?t.data.info.canBuy?void t.isInDealInfoBlock(0,function(a){return t.data.userInfo.name?/^(?:\d{11}|\d{3}\*{4}\d{4})$/.test(t.data.userInfo.phone)?t.data.adid&&0!=t.data.adid||!/\*/.test(t.data.userInfo.phone)?t.data.address?t.data.userInfo.addrDetail?e(1==t.data.userInfo.registered||t.data.agreeCheck?!0:!1):(t.setData({"errInfo.addrDetail":!0}),a.mark&&(t.scrollToBlock("addrDetail",-120),t.showComTips("请填写详细地址")),e(!1)):(t.setData({"errInfo.addr":!0}),a.mark&&(t.scrollToBlock("addrDetail",-120),t.showComTips("请选择收货区域")),e(!1)):(t.setData({"errInfo.phone":!0}),a.mark&&(t.scrollToBlock("revPhone",-120),t.showComTips("请填写正确的手机号")),e(!1)):(t.setData({"errInfo.phone":!0}),a.mark&&(t.scrollToBlock("revPhone",-120),t.showComTips("请填写手机号")),e(!1)):(t.setData({"errInfo.name":!0}),a.mark&&(t.scrollToBlock("revName",-120),t.showComTips("请填写收货人姓名")),e(!1))}):(t.showComTips("该地区暂无库存，请选择其他商品属性组合"),e(!1)):(t.showComTips("请选择商品属性"),t.scrollToBlock("dealInfoBlock",0),e(!1))},getItemData:function(e){x.suitPrice={};var t=e.item;x.canBuy=!0,x.isPlus=0!=e.plusMemberType,x.tipsContent="",x.skuId=e.item.skuId,x.isPop=t.isPop,x.venderID=t.venderID,x.skuName=e.skuName,x.ad=e.AdvertCount?e.AdvertCount.ad:"",x.color=t.Color,x.size=t.Size,x.spec=t.Spec,x.colorSizeList=t.ColorSize,x.newColorSize=t.newColorSize,x.item=t,x.skuType=t.skuType,x.marketPrice=e.price&&e.price.m?this.getPrice(e.price.m):this.getPrice("0.00"),x.price=e.price&&e.price.p?this.getPrice(e.price.p):this.getPrice("0.00"),x.skuPrice=e.price||{},x.category=t.category||[],x.images=t.image,x.spAttr=t.spAttr,x.description=t.description,x.specification=e.specification,x.expAttr=e.expAttr,x.feetype=e.feetype,x.isZiying=!t.isPop,x.pTag=e.pTag||"",x.np=e.price?e.price.np:{},x.plusFlag=e.plusFlag,x.magicLevel=e.magicLevel,x.promov2=e.promov2,x.bankpromo=e.bankpromo,x.yuyue=e.yuyue,x.miao=e.miao,x.allOverImg=e.allOverImg||0,x.mainVideoId=e.mainVideoId||"",x.skuMark="string"==typeof t.skuMark?JSON.parse(t.skuMark):t.skuMark;var a=e.price&&e.price.l||"";!a&&x.category&&x.category.length>0&&"1713"==x.category[0]&&(a=x.marketPrice),x.delPriceSale=a?(1*a).toFixed(2):"",e.taxinfo&&(x.globalInfo={nationalFlag:o.getImg(e.taxinfo.nationImgMap.m),nation:e.taxinfo.nationName,tax:e.taxinfo.taxTxt.content},x.taxTxt=e.taxinfo.taxTxt,x.serviceIconList=e.taxinfo.serviceIconList,e.item.spAttr.qqjx&&(x.serviceIconList=e.taxinfo.jingXuan.serviceList)),x.isPingou="1"==e.pingou,x.promomiao=e.promomiao,x.extraPriceFlag=!0,x.promomiao&&(x.seckillFlag=!0,x.extraPriceFlag=!1,x.promomiao.jdPrice<=0&&(x.promomiao.jdPrice=D.NO_PRICE),x.promomiao.miaoShaPrice<=0&&(x.promomiao.miaoShaPrice=D.NO_PRICE)),e.flashpurchase&&1==e.flashpurchase.yn&&(x.flashpurchaseFlag=!0),"1"==x.spAttr.YuShouNoWay&&"1"==x.spAttr.YuShou?(x.presellFlag=!0,x.extraPriceFlag=!1):x.skuMark&&x.skuMark.presale?(x.presellFlag=!0,x.extraPriceFlag=!1):"1"==x.spAttr.YuShou&&(x.subscribeFlag=!0,x.extraPriceFlag=!1),("1"==x.spAttr.isKO||e.miao&&"1"==e.miao.isKo)&&(x.buyingSpreeFlag=!0,x.extraPriceFlag=!1),e.stock||(x.stock.isNeedReal=!0),x.goodsFlag={},x.spAttr&&1==x.spAttr.isZgtk?x.goodsFlag.clothes="Zgtk":x.spAttr&&1==x.spAttr.isFzxp&&(x.goodsFlag.clothes="Fzxp"),"737"==x.category[0]&&x.spAttr.isOverseaPurchase<=0&&(x.goodsFlag.appliance=!0),/^3[\d]{7}$/.test(x.skuId)&&(x.goodsFlag.Ebook=!0),"13765"==x.category[0]&&(x.goodsFlag.secondHand=!0);var r=e.stock,i=r&&r.D&&r.D.type,s=r&&r.isJDexpress;(t.isPop&&1==i||t.isPop&&0==i&&1==s)&&(x.goodsFlag.JDexpress=!0),x.stock=r;var n=x.spAttr;return n&&n.isOverseaPurchase&&"0"!=n.isOverseaPurchase?1==n.isOverseaPurchase||3==n.isOverseaPurchase?x.skuNameFlag="global_zy":2!=n.isOverseaPurchase&&4!=n.isOverseaPurchase||(x.skuNameFlag="global"):n&&"1"==n.IsJDMarket?x.isZiying?x.skuNameFlag="jdmarket_zy":x.skuNameFlag="jdmarket":"684711"==x.venderID?x.skuNameFlag="sam":"603837"==x.venderID?x.skuNameFlag="sam_jdexpress":x.isZiying?x.skuNameFlag="zy":x.goodsFlag.JDexpress&&(x.skuNameFlag="jdexpress"),x.props=this.getSkuArrNew(e.item),x},getSkuArrNew:function(e){var t=[],a=e.salePropSeq,r=e.saleProp,i=[];if(!a||!r)return t;for(var s in r)r.hasOwnProperty(s)&&r[s]&&i.push(s);i.sort();for(var o="",n=[],d="",c={},u=0,l=i.length;u<l;u++)n=(a[o=i[u]]||[]).filter(function(e){var t=(e||"").replace(/(^\s*)|(\s*$)/g,"");return!(!t||c[t])&&(c[t]=!0,!0)}),a[o]=n,n.length>0&&((d=r[o]||"").length>2&&(d=d.replace(/^选择/,"").substr(0,4)),t.push({name:o,text:d,value:n,current:this.getCurrentSize(o)}));return t},getCurrentSize:function(e){if(x.newColorSize){for(var t=0;t<x.newColorSize.length;t++)if(x.newColorSize[t].skuId==x.skuId)return x.newColorSize[t][e];return""}return""},getSpecifySku:function(e,t){var a=[],r=t||x.newColorSize;if(r)e:for(var i=0;i<r.length;i++){for(var s in e)if(e[s]&&r[i][this.changeFirstCharUpperCase(s)]!=e[s])continue e;a.push(r[i].skuId)}return a},changeFirstCharUpperCase:function(e){return"string"==typeof e&&e.length>0?e.charAt(0).toUpperCase()+e.substring(1,e.length):""},getPrice:function(e){return this.setData({priceCanBuy:!0}),e>0?(1*e).toFixed(2):(this.setData({"info.canBuy":!1,priceCanBuy:!1}),"暂无定价")},delHtmlTag:function(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""},onVideoLoad:function(e){var t=this;this.setData({video_status:-1,isvideoPlay:!1,ismuted:!0}),i.getVideo(e.sku).then(function(e){t.setData({mainVideo_url:e.mainVideo.videoUrl,mainVideo_duration:e.mainVideo.duration,mainVideo_duration_save:e.mainVideo.duration,infoVideo_url:e.infoVideo.videoUrl,infoVideo_duration:e.infoVideo.duration,video_status:e.errCode})}).catch(function(e){t.setData({video_status:-1})})},getVideoTime:function(e){var t=parseInt(e),a=0;if(t>=60&&(a=parseInt(t/60),t=parseInt(t%60),a>=60))return!1;var r=(t<10?"0":"")+t;return a>=0&&(r=(a<10?"0":"")+parseInt(a)+":"+r),r},loadVideoErr:function(e){this.setData({isvideoErr:!0})},videoEnd:function(e){this.setData({isvideoPlay:!1,video_dots:!0})},videoShow:function(e){this.setData({isvideoPlay:!0,mainVideo_duration:this.data.mainVideo_duration_save,video_curr:this.getVideoTime(this.data.mainVideo_duration_save)}),m.PtagUtils.addPtag(I.AD_ITEM_MAIN_VIDEO_START),y.elkreport({id:"主图视频"})},videoPlay:function(e){this.setData({isvideoPlay:!0,video_dots:!1})},mutedChange:function(e){this.setData({ismuted:!this.data.ismuted})},update_time:function(e){this.setData({video_curr:this.getVideoTime(e.detail.duration-e.detail.currentTime)})},infoVideoClick:function(e){m.PtagUtils.addPtag(I.AD_ITEM_INFO_VIDEO_START),y.elkreport({id:"详情视频"})}});
},{isPage:true,isComponent:true,currentFile:'pages/aditem/index.js'});require("pages/aditem/index.js");