var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.json'] = {"component":true,"usingComponents":{"pop-group-a-poster-canvas":"../pop-group-a-poster-canvas/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.json'] = {"component":true,"usingComponents":{"basic-price":"../../../components/basic-price/basic-price","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.json'] = {"component":true,"usingComponents":{"countdown":"../countdown/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.json'] = {"component":true,"usingComponents":{"coupon-card":"./components/coupon-card/index","countdown":"./components/countdown/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['sub-async-components-package/pages/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n",])();setCssToHead([],undefined,{path:"./sub-async-components-package/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/sub-async-components-package/');$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'style']])
Z([3,'onCancelClick'])
Z([1,true])
Z([3,'mask'])
Z([3,'posterGenerateImgUrl'])
Z([[7],[3,'commonInfo']])
Z([[7],[3,'dialogType']])
Z([[7],[3,'poiInfo']])
Z([[7],[3,'productInfo']])
Z([[6],[[7],[3,'qrcodeInfo']],[3,'qrCodePosterUrl']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'dialogSource']],[1,'new-user-coupon']],[[6],[[7],[3,'discountInfo']],[3,'team_id']]],[[7],[3,'dialogType']]])
Z([3,'top-box'])
Z([a,[3,'share-friends-upper-A-'],z[7]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'dialogType']],[1,'goods']],[[2,'!'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']]]],[1,'height: 520rpx'],[1,'']])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'poi']])
Z([3,'share-friends-A-img'])
Z([3,'share-friends-poi-pic-A'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_picture']])
Z([3,'share-friends-A-mg-mask'])
Z([3,'share-friends-A-poi-name ellipsis'])
Z([a,[[6],[[7],[3,'poiInfo']],[3,'poi_name']]])
Z([3,'poi-label-A'])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_label']])
Z([[7],[3,'index']])
Z([3,'poi-label-A-item'])
Z([3,'font-size: 22rpx;'])
Z([3,'item'])
Z([a,[[7],[3,'item']]])
Z([[2,'?:'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[[2,'<'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,2]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]])
Z(z[26])
Z([a,[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[1,0]]])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'goods']])
Z([3,'share-friends-A-img-goods'])
Z([3,'share-friends-product-pic-A'])
Z(z[18])
Z([[6],[[7],[3,'productInfo']],[3,'product_pic']])
Z([3,'share-friends-A-mg-mask-goods'])
Z([3,'share-friends-A-product-name ellipsis'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'product_name']]])
Z([3,'discount-container'])
Z([[2,'?:'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[2,'?:'],[[7],[3,'labelFloat']],[1,'width: 422rpx'],[1,'']],[1,'margin-top: 16rpx']])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([3,'discount-desc'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_tips']]])
Z([3,'price-icon'])
Z([3,'¥'])
Z([3,'discount-price'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price']]])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z(z[44])
Z([3,'margin-left: 2rpx'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_suffix']]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]]])
Z(z[44])
Z([3,'/件'])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[1,0]]])
Z([3,'origin-price'])
Z([a,z[47],[[6],[[7],[3,'productInfo']],[3,'underline_price']]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[7],[3,'showLabel']]])
Z([3,'discount-label-float'])
Z([[2,'?:'],[[7],[3,'labelFloat']],[1,''],[1,'right: -90rpx']])
Z([a,[3,'立省'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[3,'元']])
Z([[9],[[9],[[9],[[8],'dialogType',[[7],[3,'dialogType']]],[[8],'discountInfo',[[7],[3,'discountInfo']]]],[[8],'dialogSource',[[7],[3,'dialogSource']]]],[[8],'showTips',[[7],[3,'showTips']]]])
Z([3,'pop-group-A-dialog-bottom'])
Z([3,'bottom-box'])
Z([3,'bg'])
Z([3,'cover'])
Z([3,'https://p0.meituan.net/ingee/cfd98cc4238d361fe30db1141f49e9e19518.png'])
Z([3,'red-packet-box'])
Z([3,'red-packet-icon'])
Z(z[18])
Z([3,'https://p0.meituan.net/ingee/4f4cd5eeeed45a5f19f31da2c16ad0b02595.png'])
Z([[2,'>'],[[6],[[7],[3,'discountInfo']],[3,'invited_user_max_bonus']],[1,0]])
Z([3,'red-packet-text'])
Z([a,[3,'好友最高可领'],[[6],[[7],[3,'discountInfo']],[3,'invited_user_max_bonus']],[3,'元红包']])
Z(z[75])
Z([3,'商家配送范围有限，建议分享给您附近的朋友'])
Z([3,'option-box'])
Z([3,'onShareClick'])
Z([3,'option'])
Z([3,'bottom-option'])
Z([3,'share'])
Z([3,'icon'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/ingee/5908dd2ac9dc3a3a6e8bd1986680577733975.png'])
Z([3,'label'])
Z([3,'微信好友'])
Z([3,'onFace2FaceClick'])
Z(z[81])
Z(z[84])
Z(z[85])
Z([3,'https://p0.meituan.net/travelcube/0b19d7e421dc8354fc71b49d0eda67826254.png'])
Z(z[87])
Z([3,'面对面扫码'])
Z([3,'onPosterClick'])
Z(z[81])
Z(z[84])
Z(z[85])
Z([3,'https://p0.meituan.net/travelcube/d8369dc209a5c63a58c9115d2338ff767841.png'])
Z(z[87])
Z([3,'保存图片'])
Z(z[2])
Z([3,'btn-box'])
Z([3,'取消'])
Z(z[65])
Z([3,'share-firends-bottom-A-outter'])
Z([3,'share-friends-bottom-A'])
Z([3,'share-title-A'])
Z([a,[3,'分享'],[[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'poi']],[1,'商家'],[[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'goods']],[1,'商品'],[1,'']]],[3,'，好友下单你最高赚']])
Z([[6],[[7],[3,'discountInfo']],[3,'tips']])
Z([3,'question-box'])
Z([3,'question-icon'])
Z(z[18])
Z([3,'https://p1.meituan.net/travelcube/789a37990170b24b4970d62825d66e1d507.png'])
Z([3,'showTipsClick'])
Z([3,'icon-hot-view'])
Z([[7],[3,'showTips']])
Z([3,'pop-box'])
Z([3,'pop-info'])
Z([a,[[6],[[7],[3,'discountInfo']],[3,'tips']]])
Z([3,'pop-icon'])
Z(z[18])
Z([3,'https://p0.meituan.net/travelcube/4e78dfb001ac036e5552b260cfbcd6fc255.png'])
Z([3,'middle'])
Z([3,'share-friends-price-detail-A'])
Z([3,'share-friends-price-icon-A'])
Z(z[47])
Z([3,'share-friends-price-A'])
Z([a,[[6],[[7],[3,'discountInfo']],[3,'discount_amount']]])
Z([3,'share-firends-wxicon'])
Z(z[18])
Z([3,'https://p0.meituan.net/travelcube/d7ef6b9c0ab3ada8d03b3a41ada32a7c1078.png'])
Z([3,'share-friends-price-text'])
Z([3,'现金'])
Z([[6],[[7],[3,'discountInfo']],[3,'high_commission_label']])
Z([3,'high_commission_label'])
Z([a,[[6],[[7],[3,'discountInfo']],[3,'high_commission_label']]])
Z([[2,'&&'],[[7],[3,'dialogSource']],[[2,'==='],[[7],[3,'dialogSource']],[1,'new-user-coupon']]])
Z([3,'white-space'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'discountInfo']],[3,'act_url']],[[7],[3,'dialogSource']]],[[2,'!=='],[[7],[3,'dialogSource']],[1,'new-user-coupon']]])
Z([3,'jumpActivity'])
Z([3,'go-act-wrapper'])
Z([3,'go-act-text'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'discountInfo']],[3,'owner_user_type']],[1,'1']],[[6],[[7],[3,'discountInfo']],[3,'entrance_tips']],[1,'活动详情']]])
Z([3,'go-act-arrow'])
Z([3,'heightFix'])
Z([3,'https://p0.meituan.net/travelcube/9bb12bd8c56c1dbb90b652692a0fa903364.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'];d_[x[0]]={}
d_[x[0]]["pop-group-A-dialog-bottom"]=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var b=x[0]+':pop-group-A-dialog-bottom'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',107,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',108,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',109,e,s,gg)
var oH=_oz(z,110,e,s,gg)
_(cF,oH)
var hG=_v()
_(cF,hG)
if(_oz(z,111,e,s,gg)){hG.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',112,e,s,gg)
var lK=_mz(z,'image',['class',113,'mode',1,'src',2],[],e,s,gg)
_(cI,lK)
var aL=_mz(z,'view',['bindtap',116,'class',1],[],e,s,gg)
_(cI,aL)
var oJ=_v()
_(cI,oJ)
if(_oz(z,118,e,s,gg)){oJ.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',119,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',120,e,s,gg)
var bO=_oz(z,121,e,s,gg)
_(eN,bO)
_(tM,eN)
var oP=_mz(z,'image',['class',122,'mode',1,'src',2],[],e,s,gg)
_(tM,oP)
_(oJ,tM)
}
oJ.wxXCkey=1
_(hG,cI)
}
hG.wxXCkey=1
_(xC,cF)
var xQ=_n('view')
_rz(z,xQ,'class',125,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',126,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',127,e,s,gg)
var hU=_oz(z,128,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('view')
_rz(z,oV,'class',129,e,s,gg)
var cW=_oz(z,130,e,s,gg)
_(oV,cW)
var oX=_mz(z,'image',['class',131,'mode',1,'src',2],[],e,s,gg)
_(oV,oX)
_(fS,oV)
var lY=_n('view')
_rz(z,lY,'class',134,e,s,gg)
var aZ=_oz(z,135,e,s,gg)
_(lY,aZ)
_(fS,lY)
_(xQ,fS)
var oR=_v()
_(xQ,oR)
if(_oz(z,136,e,s,gg)){oR.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',137,e,s,gg)
var e2=_oz(z,138,e,s,gg)
_(t1,e2)
_(oR,t1)
}
oR.wxXCkey=1
_(xC,xQ)
var oD=_v()
_(xC,oD)
if(_oz(z,139,e,s,gg)){oD.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',140,e,s,gg)
_(oD,b3)
}
var fE=_v()
_(xC,fE)
if(_oz(z,141,e,s,gg)){fE.wxVkey=1
var o4=_mz(z,'view',['bind:tap',142,'class',1],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',144,e,s,gg)
var o6=_oz(z,145,e,s,gg)
_(x5,o6)
_(o4,x5)
var f7=_mz(z,'image',['class',146,'mode',1,'src',2],[],e,s,gg)
_(o4,f7)
_(fE,o4)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_mz(z,'view',['catch:tap',2,'catch:touchmove',1,'class',2],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'pop-group-a-poster-canvas',['bind:posterGenerateImgUrl',5,'commonInfo',1,'dialogType',2,'poiInfo',3,'productInfo',4,'qrCodePosterUrl',5],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',12,e,s,gg)
var hG=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,15,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',16,e,s,gg)
var oJ=_mz(z,'image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(cI,oJ)
var lK=_n('view')
_rz(z,lK,'class',20,e,s,gg)
_(cI,lK)
_(oH,cI)
var aL=_n('view')
_rz(z,aL,'class',21,e,s,gg)
var tM=_oz(z,22,e,s,gg)
_(aL,tM)
_(oH,aL)
var eN=_n('view')
_rz(z,eN,'class',23,e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['class',26,'style',1],[],fS,oR,gg)
var cW=_oz(z,29,fS,oR,gg)
_(oV,cW)
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,24,xQ,e,s,gg,oP,'item','index','{{index}}')
var bO=_v()
_(eN,bO)
if(_oz(z,30,e,s,gg)){bO.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',31,e,s,gg)
var lY=_oz(z,32,e,s,gg)
_(oX,lY)
_(bO,oX)
}
bO.wxXCkey=1
_(oH,eN)
}
else if(_oz(z,33,e,s,gg)){oH.wxVkey=2
var aZ=_n('view')
_rz(z,aZ,'class',34,e,s,gg)
var t1=_mz(z,'image',['class',35,'mode',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',38,e,s,gg)
_(aZ,e2)
_(oH,aZ)
var b3=_n('view')
_rz(z,b3,'class',39,e,s,gg)
var o4=_oz(z,40,e,s,gg)
_(b3,o4)
_(oH,b3)
var x5=_mz(z,'view',['class',41,'style',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,43,e,s,gg)){o6.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',44,e,s,gg)
var oBB=_oz(z,45,e,s,gg)
_(cAB,oBB)
_(o6,cAB)
}
var lCB=_n('view')
_rz(z,lCB,'class',46,e,s,gg)
var aDB=_oz(z,47,e,s,gg)
_(lCB,aDB)
_(x5,lCB)
var tEB=_n('view')
_rz(z,tEB,'class',48,e,s,gg)
var eFB=_oz(z,49,e,s,gg)
_(tEB,eFB)
_(x5,tEB)
var f7=_v()
_(x5,f7)
if(_oz(z,50,e,s,gg)){f7.wxVkey=1
var bGB=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var oHB=_oz(z,53,e,s,gg)
_(bGB,oHB)
_(f7,bGB)
}
var c8=_v()
_(x5,c8)
if(_oz(z,54,e,s,gg)){c8.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',55,e,s,gg)
var oJB=_oz(z,56,e,s,gg)
_(xIB,oJB)
_(c8,xIB)
}
var h9=_v()
_(x5,h9)
if(_oz(z,57,e,s,gg)){h9.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',58,e,s,gg)
var cLB=_oz(z,59,e,s,gg)
_(fKB,cLB)
_(h9,fKB)
}
var o0=_v()
_(x5,o0)
if(_oz(z,60,e,s,gg)){o0.wxVkey=1
var hMB=_mz(z,'view',['class',61,'style',1],[],e,s,gg)
var oNB=_oz(z,63,e,s,gg)
_(hMB,oNB)
_(o0,hMB)
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
_(oH,x5)
}
oH.wxXCkey=1
_(cF,hG)
var cOB=_v()
_(cF,cOB)
var oPB=_oz(z,65,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,64,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],1,2492)
_(xC,cF)
}
var tSB=_n('view')
_rz(z,tSB,'class',66,e,s,gg)
var eTB=_mz(z,'image',['class',67,'mode',1,'src',2],[],e,s,gg)
_(tSB,eTB)
var bUB=_n('view')
_rz(z,bUB,'class',70,e,s,gg)
var xWB=_mz(z,'image',['class',71,'mode',1,'src',2],[],e,s,gg)
_(bUB,xWB)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,74,e,s,gg)){oVB.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'class',75,e,s,gg)
var fYB=_oz(z,76,e,s,gg)
_(oXB,fYB)
_(oVB,oXB)
}
else{oVB.wxVkey=2
var cZB=_n('view')
_rz(z,cZB,'class',77,e,s,gg)
var h1B=_oz(z,78,e,s,gg)
_(cZB,h1B)
_(oVB,cZB)
}
oVB.wxXCkey=1
_(tSB,bUB)
var o2B=_n('view')
_rz(z,o2B,'class',79,e,s,gg)
var c3B=_mz(z,'button',['catch:tap',80,'class',1,'data-sharetype',2,'openType',3],[],e,s,gg)
var o4B=_mz(z,'image',['class',84,'mode',1,'src',2],[],e,s,gg)
_(c3B,o4B)
var l5B=_n('text')
_rz(z,l5B,'class',87,e,s,gg)
var a6B=_oz(z,88,e,s,gg)
_(l5B,a6B)
_(c3B,l5B)
_(o2B,c3B)
var t7B=_mz(z,'button',['catch:tap',89,'class',1],[],e,s,gg)
var e8B=_mz(z,'image',['class',91,'mode',1,'src',2],[],e,s,gg)
_(t7B,e8B)
var b9B=_n('text')
_rz(z,b9B,'class',94,e,s,gg)
var o0B=_oz(z,95,e,s,gg)
_(b9B,o0B)
_(t7B,b9B)
_(o2B,t7B)
var xAC=_mz(z,'button',['catch:tap',96,'class',1],[],e,s,gg)
var oBC=_mz(z,'image',['class',98,'mode',1,'src',2],[],e,s,gg)
_(xAC,oBC)
var fCC=_n('text')
_rz(z,fCC,'class',101,e,s,gg)
var cDC=_oz(z,102,e,s,gg)
_(fCC,cDC)
_(xAC,fCC)
_(o2B,xAC)
_(tSB,o2B)
var hEC=_mz(z,'view',['catch:tap',103,'class',1],[],e,s,gg)
var oFC=_oz(z,105,e,s,gg)
_(hEC,oFC)
_(tSB,hEC)
_(oB,tSB)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'] = [$gwx6_XC_0, './sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.wxml'] = $gwx6_XC_0( './sub-async-components-package/async-components/pop-group-a-dialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/pop-group-a-dialog/index.wxss'] = setCssToHead([".",[1],"box{align-items:center;background-color:rgba(0,0,0,.7);display:flex;flex-direction:column;height:100vh;justify-content:space-between;position:fixed;width:",[0,750],";z-index:1000}\n.",[1],"box,.",[1],"mask{bottom:0;left:0;top:0}\n.",[1],"mask{position:absolute;right:0}\n.",[1],"top-box{align-items:center;display:flex;flex-direction:column;justify-content:center;margin-bottom:",[0,550],";position:relative}\n.",[1],"share-firends-bottom-A-outter{background-color:#c90900;border-radius:",[0,22]," ",[0,22]," ",[0,50]," ",[0,50],";height:",[0,364],";width:",[0,500],"}\n.",[1],"share-friends-bottom-A{align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/fab24ce3cf912c116e3933bb31880d3c104621.png\x22);background-repeat:no-repeat;background-size:100%;box-sizing:border-box;display:flex;flex-direction:column;height:",[0,319.5],";justify-content:space-between;margin-top:",[0,44.5],";padding:",[0,78]," 0 ",[0,20],";position:relative;width:",[0,500],"}\n.",[1],"share-title-A{align-items:center;color:#fff;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;justify-content:center;letter-spacing:0;line-height:",[0,44],";text-align:center}\n.",[1],"share-firends-wxicon{height:",[0,29],";position:absolute;width:",[0,30],"}\n.",[1],"share-friends-price-detail-A{align-items:baseline;display:flex;justify-content:center}\n.",[1],"share-friends-price-icon-A{color:#fff;font-family:MEITUANDIGITALTYPE-MEDIUM;font-size:",[0,40],";font-weight:500;line-height:",[0,40],";text-align:center}\n.",[1],"share-friends-price-A{color:#fff;font-family:MEITUANDIGITALTYPE-BOLD;font-size:",[0,80],";font-weight:700;line-height:",[0,72],";position:relative}\n.",[1],"share-friends-price-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;line-height:",[0,34],";text-align:center}\n.",[1],"poi-label-A{margin-top:",[0,16],"}\n.",[1],"poi-label-A,.",[1],"poi-label-A-item{align-items:center;display:flex;justify-content:center}\n.",[1],"poi-label-A-item{border:1px solid rgba(255,60,38,.3);border-radius:",[0,9.06],";box-sizing:border-box;color:#ff3c26;font-family:PingFangSC-Semibold;font-size:",[0,22],";font-weight:600;height:",[0,44],";letter-spacing:0;line-height:",[0,28],";margin-right:",[0,8],";padding:",[0,6]," ",[0,8],"}\n.",[1],"share-friends-A-img{border-radius:",[0,24],";height:",[0,160],";margin-top:",[0,40],";position:relative;width:",[0,160],"}\n.",[1],"share-friends-A-img-goods{border-radius:",[0,24],";height:",[0,316],";position:relative;width:",[0,422],"}\n.",[1],"share-friends-A-poi-name{margin-top:",[0,16],";text-align:center}\n.",[1],"share-friends-A-poi-name,.",[1],"share-friends-A-product-name{color:#575859;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";width:100%}\n.",[1],"share-friends-A-product-name{line-height:",[0,28],";margin-top:",[0,24],"}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"share-friends-upper-A-goods,.",[1],"share-friends-upper-A-poi{align-items:center;background-color:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:",[0,-120],";box-sizing:border-box;display:flex;flex-direction:column;height:",[0,386],";justify-content:flex-start;padding:0 ",[0,16],";position:relative;width:",[0,470],"}\n.",[1],"share-friends-upper-A-goods{align-items:flex-start;box-sizing:border-box;height:",[0,536],";padding:",[0,24]," ",[0,24]," 0}\n.",[1],"share-friends-A-mg-mask-goods,.",[1],"share-friends-product-pic-A{border-radius:",[0,24],";height:",[0,316],";width:",[0,422],"}\n.",[1],"share-friends-A-mg-mask-goods{background-color:rgba(0,0,0,.03);left:0;position:absolute;top:0}\n.",[1],"share-friends-A-mg-mask,.",[1],"share-friends-poi-pic-A{border-radius:",[0,24],";height:",[0,160],";width:",[0,160],"}\n.",[1],"share-friends-A-mg-mask{background-color:rgba(0,0,0,.03);left:0;position:absolute;top:0}\n.",[1],"activity-amount-A,.",[1],"activity-discribe-A-up,.",[1],"activity-text{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,44],";text-align:center}\n.",[1],"activity-discribe-A-up{margin-top:",[0,14],"}\n.",[1],"activity-discribe-A-bottom{align-items:baseline;display:flex;justify-content:center;margin-top:",[0,4],"}\n.",[1],"top-qrcode{align-items:center;background-color:#fff;border-radius:",[0,28]," ",[0,28]," 0 0;display:flex;height:",[0,472],";justify-content:center;margin-top:",[0,16],";width:",[0,572],"}\n.",[1],"activity-amount-A{color:#ffed6b}\n.",[1],"qrcode-scan-A{height:",[0,360],";width:",[0,360],"}\n.",[1],"discount-container{align-items:baseline;display:flex;justify-content:flex-start;margin-top:",[0,36],";position:relative;white-space:nowrap}\n.",[1],"discount-desc{color:#ff3c26;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,28],"}\n.",[1],"price-icon{font-size:",[0,24],";line-height:",[0,24],";text-align:center}\n.",[1],"discount-price,.",[1],"price-icon{color:#ff4a26;font-family:MEITUANDIGITALTYPE-BOLD;font-weight:700;margin-left:",[0,2],"}\n.",[1],"discount-price{font-size:",[0,36],";line-height:",[0,36],"}\n.",[1],"origin-price{color:#a4a5a6;font-size:",[0,24],";letter-spacing:0;line-height:",[0,24],";margin-left:",[0,4],";text-decoration:line-through}\n.",[1],"discount-label-float{background:rgba(255,60,38,.1);border-radius:",[0,16]," ",[0,16]," ",[0,16]," ",[0,0],";box-sizing:border-box;color:#ff3c26;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,28],";max-width:",[0,120],";padding:",[0,2]," ",[0,8],";position:absolute;right:0;top:",[0,-30],"}\n.",[1],"go-act-wrapper{align-items:center;color:#fff;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;justify-content:center;line-height:",[0,24],"}\n.",[1],"go-act-arrow{height:",[0,26],";width:",[0,20],"}\n.",[1],"white-space{height:",[0,26],";width:",[0,100],"}\n.",[1],"high_commission_label{background:#fff;border:1px solid #ff75a1;border-radius:",[0,24],";color:#ff4569;font-size:",[0,24],";font-weight:400;line-height:",[0,28],";padding:",[0,8]," ",[0,11],";text-align:center}\n.",[1],"bottom-box{align-items:center;background-color:#f5f5f5;border-radius:",[0,44]," ",[0,44]," 0 0;bottom:0;display:flex;flex-direction:column;height:",[0,450],";overflow:hidden;padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"bg,.",[1],"bottom-box{left:0;position:absolute;right:0;width:",[0,750],"}\n.",[1],"bg{background-image:url(https://p0.meituan.net/ingee/cfd98cc4238d361fe30db1141f49e9e19518.png);background-repeat:no-repeat;background-size:cover;height:",[0,92],";top:0}\n.",[1],"red-packet-box{align-items:center;display:flex;height:",[0,32],";justify-content:center;margin-bottom:",[0,62],";margin-top:",[0,30],";width:",[0,750],";z-index:0}\n.",[1],"red-packet-icon{height:",[0,40],";margin-right:",[0,8],";width:",[0,40],"}\n.",[1],"red-packet-text{color:#ff004e;font-size:",[0,28],";font-weight:700}\n.",[1],"option-box{justify-content:space-between;margin-bottom:",[0,50],";width:",[0,540],"}\n.",[1],"option,.",[1],"option-box{align-items:center;display:flex}\n.",[1],"option{background-color:#f5f5f5;flex-direction:column;flex-shrink:0;margin:0;padding:0;width:",[0,120],"}\n.",[1],"icon{border-radius:50%;height:",[0,100],";width:",[0,100],"}\n.",[1],"label{color:#666;font-size:",[0,24],";margin-top:",[0,16],"}\n.",[1],"btn-box{background-color:#fff;border-radius:",[0,40],";font-size:",[0,30],";font-weight:700;height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,686],"}\n.",[1],"question-box{margin-left:",[0,4],";overflow:visible;position:relative}\n.",[1],"question-box,.",[1],"question-icon{height:",[0,34],";width:",[0,34],"}\n.",[1],"icon-hot-view{height:",[0,44],";left:",[0,-5],";position:absolute;top:",[0,-5],";width:",[0,44],"}\n.",[1],"pop-box{align-items:center;display:flex;flex-direction:column;justify-content:flex-start;left:50%;position:absolute;top:",[0,-58],";transform:translateX(-50%)}\n.",[1],"pop-info{text-wrap:nowrap;background:rgba(26,26,26,.9);border-radius:",[0,16],";box-sizing:border-box;color:#fff;font-size:",[0,22],";height:",[0,52],";line-height:",[0,28],";padding:",[0,12]," ",[0,16],";width:max-content}\n.",[1],"pop-icon{height:",[0,8],";margin-top:-1px;width:",[0,22],"}\n",],undefined,{path:"./sub-async-components-package/async-components/pop-group-a-dialog/index.wxss"});
}$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'style']])
Z([3,'close'])
Z([1,true])
Z([3,'top-panel'])
Z([3,'center-container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'goods']],[1,'scan-qrcode-A'],[[2,'?:'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,0]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]],[1,'scan-qrcode-poi-coupon-A'],[1,'scan-qrcode-poi-A']]])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'goods']])
Z([[9],[[8],'discountInfo',[[7],[3,'discountInfo']]],[[8],'qrcodeInfo',[[7],[3,'qrcodeInfo']]]])
Z([3,'goods-facs-sacn-A'])
Z([3,'goods-qrcode-detail'])
Z([3,'goods-pic-wrap'])
Z([3,'goods-pic-A'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'productInfo']],[3,'product_pic']])
Z([3,'grey-mask'])
Z([3,'scan-right-container'])
Z([3,'goods-name ellipse'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'product_name']]])
Z([3,'poi-detail'])
Z([3,'poi-pic-A'])
Z(z[13])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_picture']])
Z([3,'poi-name-A ellipse'])
Z([[2,'?:'],[[7],[3,'labelFloat']],[1,'width: 62%'],[1,'']])
Z([a,[[6],[[7],[3,'poiInfo']],[3,'poi_name']]])
Z([3,'pop-group-a-discount-container'])
Z([[2,'?:'],[[7],[3,'labelFloat']],[1,'width:412rpx'],[1,'']])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([3,'discount-desc'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_tips']]])
Z([3,'price-icon'])
Z([3,'¥'])
Z([3,'discount-price'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price']]])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z(z[29])
Z([3,'margin-left: 2rpx'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_suffix']]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]]])
Z(z[29])
Z([3,'/件'])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[1,0]]])
Z([3,'origin-price'])
Z([a,z[32],[[6],[[7],[3,'productInfo']],[3,'underline_price']]])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[[7],[3,'showLabel']]])
Z([[2,'?:'],[[7],[3,'labelFloat']],[1,'discount-label-float'],[1,'discount-label']])
Z([a,[3,'立省'],[[6],[[7],[3,'productInfo']],[3,'preferential_label']],[3,'元']])
Z([[2,'==='],[[7],[3,'dialogType']],[1,'poi']])
Z(z[8])
Z(z[9])
Z([3,'poi-bottom-container'])
Z([[2,'?:'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,0]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]],[1,'height: 243rpx'],[1,'']])
Z([3,'poi-pic-scan-A'])
Z(z[13])
Z(z[22])
Z([3,'poi-name-scan-A ellipse'])
Z([a,z[25][1]])
Z([3,'poi-label-A'])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_label']])
Z([[7],[3,'index']])
Z([3,'poi-label-A-item'])
Z([3,'item'])
Z([a,[[7],[3,'item']]])
Z([[2,'?:'],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[[2,'<'],[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_label']],[3,'length']],[1,2]]],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']]])
Z(z[61])
Z([a,[[6],[[6],[[7],[3,'poiInfo']],[3,'poi_additional_label']],[1,0]]])
Z(z[2])
Z([3,'share-pannel-close'])
Z(z[9])
Z([3,'activity-discribe-A-up'])
Z([3,'扫码下单商品'])
Z([3,'activity-discribe-A-bottom activity-text'])
Z([3,'好友最高领'])
Z([3,'activity-amount-A'])
Z([a,[[6],[[7],[3,'discountInfo']],[3,'invited_user_max_bonus']],z[47][3]])
Z([3,'activity-text'])
Z([3,'红包'])
Z([3,'top-qrcode'])
Z([3,'qr-code-wrapper'])
Z([3,'qrcode-scan-A'])
Z(z[13])
Z([[6],[[7],[3,'qrcodeInfo']],[3,'qrCodeUrl']])
Z([3,'meituan-icon'])
Z(z[13])
Z([3,'https://p0.meituan.net/travelcube/a396e2126e47a64aac163c861e30cae96111.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'];d_[x[0]]={}
d_[x[0]]["goods-facs-sacn-A"]=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var b=x[0]+':goods-facs-sacn-A'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-face2face/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',70,e,s,gg)
var xC=_oz(z,71,e,s,gg)
_(oB,xC)
_(r,oB)
var oD=_n('view')
_rz(z,oD,'class',72,e,s,gg)
var fE=_oz(z,73,e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',74,e,s,gg)
var hG=_oz(z,75,e,s,gg)
_(cF,hG)
_(oD,cF)
var oH=_n('view')
_rz(z,oH,'class',76,e,s,gg)
var cI=_oz(z,77,e,s,gg)
_(oH,cI)
_(oD,oH)
_(r,oD)
var oJ=_n('view')
_rz(z,oJ,'class',78,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',79,e,s,gg)
var aL=_mz(z,'image',['class',80,'mode',1,'src',2],[],e,s,gg)
_(lK,aL)
var tM=_mz(z,'image',['class',83,'mode',1,'src',2],[],e,s,gg)
_(lK,tM)
_(oJ,lK)
_(r,oJ)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var oHC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lIC=_mz(z,'scroll-view',['catch:tap',2,'catch:touchmove',1,'class',2],[],e,s,gg)
var aJC=_n('view')
_rz(z,aJC,'class',5,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',6,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,7,e,s,gg)){eLC.wxVkey=1
var oNC=_v()
_(eLC,oNC)
var xOC=_oz(z,9,e,s,gg)
var oPC=_gd(x[0],xOC,e_,d_)
if(oPC){
var fQC=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oNC.wxXCkey=3
oPC(fQC,fQC,oNC,gg)
gg.f=cur_globalf
}
else _w(xOC,x[0],1,398)
var cRC=_n('view')
_rz(z,cRC,'class',10,e,s,gg)
var hSC=_n('view')
_rz(z,hSC,'class',11,e,s,gg)
var oTC=_mz(z,'image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(hSC,oTC)
var cUC=_n('view')
_rz(z,cUC,'class',15,e,s,gg)
_(hSC,cUC)
_(cRC,hSC)
var oVC=_n('view')
_rz(z,oVC,'class',16,e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'class',17,e,s,gg)
var aXC=_oz(z,18,e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
var tYC=_n('view')
_rz(z,tYC,'class',19,e,s,gg)
var eZC=_mz(z,'image',['class',20,'mode',1,'src',2],[],e,s,gg)
_(tYC,eZC)
var b1C=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var o2C=_oz(z,25,e,s,gg)
_(b1C,o2C)
_(tYC,b1C)
_(oVC,tYC)
var x3C=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,28,e,s,gg)){o4C.wxVkey=1
var c9C=_n('view')
_rz(z,c9C,'class',29,e,s,gg)
var o0C=_oz(z,30,e,s,gg)
_(c9C,o0C)
_(o4C,c9C)
}
var lAD=_n('view')
_rz(z,lAD,'class',31,e,s,gg)
var aBD=_oz(z,32,e,s,gg)
_(lAD,aBD)
_(x3C,lAD)
var tCD=_n('view')
_rz(z,tCD,'class',33,e,s,gg)
var eDD=_oz(z,34,e,s,gg)
_(tCD,eDD)
_(x3C,tCD)
var f5C=_v()
_(x3C,f5C)
if(_oz(z,35,e,s,gg)){f5C.wxVkey=1
var bED=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var oFD=_oz(z,38,e,s,gg)
_(bED,oFD)
_(f5C,bED)
}
var c6C=_v()
_(x3C,c6C)
if(_oz(z,39,e,s,gg)){c6C.wxVkey=1
var xGD=_n('view')
_rz(z,xGD,'class',40,e,s,gg)
var oHD=_oz(z,41,e,s,gg)
_(xGD,oHD)
_(c6C,xGD)
}
var h7C=_v()
_(x3C,h7C)
if(_oz(z,42,e,s,gg)){h7C.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',43,e,s,gg)
var cJD=_oz(z,44,e,s,gg)
_(fID,cJD)
_(h7C,fID)
}
var o8C=_v()
_(x3C,o8C)
if(_oz(z,45,e,s,gg)){o8C.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',46,e,s,gg)
var oLD=_oz(z,47,e,s,gg)
_(hKD,oLD)
_(o8C,hKD)
}
o4C.wxXCkey=1
f5C.wxXCkey=1
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
_(oVC,x3C)
_(cRC,oVC)
_(eLC,cRC)
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,48,e,s,gg)){bMC.wxVkey=1
var cMD=_v()
_(bMC,cMD)
var oND=_oz(z,50,e,s,gg)
var lOD=_gd(x[0],oND,e_,d_)
if(lOD){
var aPD=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[0],1,1854)
var tQD=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var eRD=_mz(z,'image',['class',53,'mode',1,'src',2],[],e,s,gg)
_(tQD,eRD)
var bSD=_n('view')
_rz(z,bSD,'class',56,e,s,gg)
var oTD=_oz(z,57,e,s,gg)
_(bSD,oTD)
_(tQD,bSD)
var xUD=_n('view')
_rz(z,xUD,'class',58,e,s,gg)
var fWD=_v()
_(xUD,fWD)
var cXD=function(oZD,hYD,c1D,gg){
var l3D=_n('view')
_rz(z,l3D,'class',61,oZD,hYD,gg)
var a4D=_oz(z,63,oZD,hYD,gg)
_(l3D,a4D)
_(c1D,l3D)
return c1D
}
fWD.wxXCkey=2
_2z(z,59,cXD,e,s,gg,fWD,'item','index','{{index}}')
var oVD=_v()
_(xUD,oVD)
if(_oz(z,64,e,s,gg)){oVD.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',65,e,s,gg)
var e6D=_oz(z,66,e,s,gg)
_(t5D,e6D)
_(oVD,t5D)
}
oVD.wxXCkey=1
_(tQD,xUD)
_(bMC,tQD)
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(aJC,tKC)
var b7D=_mz(z,'view',['catch:tap',67,'class',1],[],e,s,gg)
_(aJC,b7D)
_(lIC,aJC)
_(oHC,lIC)
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'] = [$gwx6_XC_1, './sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.wxml'] = $gwx6_XC_1( './sub-async-components-package/async-components/pop-group-a-face2face/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/pop-group-a-face2face/index.wxss'] = setCssToHead([".",[1],"box{align-items:center;background-color:rgba(0,0,0,.8);bottom:0;display:flex;flex-direction:column;left:0;position:fixed;top:0;width:",[0,750],";z-index:1000}\n.",[1],"top-panel{-webkit-overflow-scrolling:touch;flex:1;overflow:scroll}\n.",[1],"center-container,.",[1],"top-panel{align-items:center;display:flex;flex-direction:column;justify-content:center;position:relative}\n.",[1],"center-container{height:100%;padding-top:",[0,10],"}\n.",[1],"scan-qrcode-A,.",[1],"scan-qrcode-poi-A,.",[1],"scan-qrcode-poi-coupon-A{-webkit-overflow-scrolling:touch;align-items:center;background-image:url(\x22https://p1.meituan.net/travelcube/3e9ab94edb5488f85ba71fea66f47bf7218198.png\x22);background-repeat:no-repeat;background-size:100%;border-radius:",[0,44],";display:flex;flex-direction:column;height:",[0,764],";justify-content:flex-start;margin:0 auto;width:",[0,620],"}\n.",[1],"scan-qrcode-poi-A{background-image:url(\x22https://p1.meituan.net/travelcube/79a75bd45b2ca3a19013b6d389ff1bf5228742.png\x22);height:",[0,806],"}\n.",[1],"scan-qrcode-poi-coupon-A{background-image:url(\x22https://p0.meituan.net/travelcube/d1c413208b309eedad81d6b26353e598234502.png\x22);height:",[0,860],"}\n.",[1],"goods-qrcode-detail{align-items:flex-start;background-color:#fff;border-radius:0 0 ",[0,28]," ",[0,28],";box-sizing:border-box;display:flex;height:",[0,149],";justify-content:flex-start;margin-top:",[0,-1],";padding:0 ",[0,16]," ",[0,28],";width:",[0,572],"}\n.",[1],"goods-pic-wrap{border-radius:",[0,10],";position:relative}\n.",[1],"goods-pic-A,.",[1],"grey-mask{border-radius:",[0,10],";height:",[0,110],";width:",[0,110],"}\n.",[1],"grey-mask{background-color:rgba(0,0,0,.03);left:0;position:absolute;top:0}\n.",[1],"scan-right-container{align-items:flex-start;display:flex;flex:1;flex-direction:column;justify-content:flex-start;margin-left:",[0,16],";overflow:hidden}\n.",[1],"goods-name{color:#575859;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,34],";width:100%}\n.",[1],"poi-bottom-container{align-items:center;background-color:#fff;border-radius:0 0 ",[0,28]," ",[0,28],";display:flex;flex-direction:column;height:",[0,189],";justify-content:flex-start;margin-top:",[0,-1],";width:",[0,572],"}\n.",[1],"poi-pic-scan-A{border:1px solid #e7e7e7;border-radius:",[0,10],";box-sizing:border-box;height:",[0,120],";margin-top:",[0,-20],";width:",[0,120],"}\n.",[1],"coupon-container{margin-top:",[0,13],";width:",[0,572],"}\n.",[1],"coupon-container,.",[1],"poi-label-A{align-items:center;display:flex;justify-content:center}\n.",[1],"poi-label-A{margin-top:",[0,16],"}\n.",[1],"poi-label-A-item{align-items:center;border:1px solid rgba(255,60,38,.3);border-radius:",[0,9.06],";box-sizing:border-box;color:#ff3c26;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,22],";font-weight:600;height:",[0,44],";justify-content:center;letter-spacing:0;line-height:",[0,28],";margin-right:",[0,8],";padding:",[0,6]," ",[0,8],"}\n.",[1],"poi-name-scan-A{color:#575859;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;line-height:",[0,40],";margin-top:",[0,21],";max-width:",[0,500],"}\n.",[1],"poi-detail{align-items:center;display:flex;justify-content:flex-start;margin-bottom:",[0,10],";margin-top:",[0,4],";width:100%}\n.",[1],"poi-name-A{color:#858687;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,30],";margin-left:",[0,8],";width:100%}\n.",[1],"poi-pic-A{border:1px solid #f1f1f2;border-radius:",[0,4],";box-sizing:border-box;flex-shrink:0;height:",[0,26],";width:",[0,28],"}\n.",[1],"ellipse{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"discount-container,.",[1],"pop-group-a-discount-container{align-items:baseline;display:flex;justify-content:flex-start;position:relative;white-space:nowrap}\n.",[1],"discount-desc{color:#ff3c26;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,28],"}\n.",[1],"price-icon{font-size:",[0,24],";line-height:",[0,24],";text-align:center}\n.",[1],"discount-price,.",[1],"price-icon{color:#ff4a26;font-family:MEITUANDIGITALTYPE-BOLD;font-weight:700;margin-left:",[0,2],"}\n.",[1],"discount-price{font-size:",[0,36],";line-height:",[0,36],"}\n.",[1],"origin-price{color:#a4a5a6;font-size:",[0,24],";letter-spacing:0;line-height:",[0,24],";margin-left:",[0,4],";text-decoration:line-through}\n.",[1],"discount-label,.",[1],"discount-label-float{background:rgba(255,60,38,.1);border-radius:",[0,16],";box-sizing:border-box;color:#ff3c26;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,28],";max-width:",[0,120],";padding:",[0,2]," ",[0,8],"}\n.",[1],"discount-label{margin-left:",[0,6],";margin-top:",[0,8],"}\n.",[1],"discount-label-float{border-radius:",[0,16]," ",[0,16]," ",[0,16]," 0;position:absolute;right:",[0,0],";top:",[0,-30],"}\n.",[1],"activity-amount-A,.",[1],"activity-discribe-A-up,.",[1],"activity-text{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,44],";text-align:center}\n.",[1],"activity-discribe-A-up{margin-top:",[0,14],"}\n.",[1],"activity-discribe-A-bottom{align-items:baseline;display:flex;justify-content:center;margin-top:",[0,4],"}\n.",[1],"top-qrcode{align-items:center;background-color:#fff;border-radius:",[0,28]," ",[0,28]," 0 0;display:flex;height:",[0,472],";justify-content:center;margin-top:",[0,16],";width:",[0,572],"}\n.",[1],"qr-code-wrapper{height:",[0,400],";position:relative;width:",[0,400],"}\n.",[1],"activity-amount-A{color:#ffed6b}\n.",[1],"qrcode-scan-A{height:",[0,400],";width:",[0,400],"}\n.",[1],"meituan-icon{height:",[0,75],";left:",[0,162.5],";position:absolute;top:",[0,162.5],";width:",[0,75],"}\n.",[1],"share-pannel-close{background:url(\x22https://p0.meituan.net/ingee/f650275bda987cda0de48aa504a23026441.png\x22) no-repeat;background-position:50%;background-size:",[0,40]," ",[0,40],";border:",[0,1]," solid #fff;border-radius:",[0,72],";height:",[0,72],";margin-top:",[0,48],";width:",[0,72],"}\n",],undefined,{path:"./sub-async-components-package/async-components/pop-group-a-face2face/index.wxss"});
}$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poster-canvas-of-pop-group-a'])
Z([a,[3,'position: absolute; top: 0px; left: -9999px; width: '],[[7],[3,'width']],[3,'px; height: '],[[7],[3,'height']],[3,'px;']])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var x9D=_mz(z,'canvas',['id',0,'style',1,'type',1],[],e,s,gg)
_(r,x9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'] = [$gwx6_XC_2, './sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml'] = $gwx6_XC_2( './sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxss'] = setCssToHead([],undefined,{path:"./sub-async-components-package/async-components/pop-group-a-poster-canvas/index.wxss"});
}$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'style']])
Z([3,'close'])
Z([1,true])
Z([3,'mask'])
Z([3,'poster-box'])
Z([a,[3,'background-image: url('],[[7],[3,'bgUrl']],[3,'); height: '],[[7],[3,'posterHeight']],[3,'rpx;']])
Z([3,'avatar-box'])
Z([3,'avatar'])
Z([3,'aspectFill'])
Z([[2,'||'],[[6],[[7],[3,'commonInfo']],[3,'user_avatar']],[1,'https://p0.meituan.net/travelcube/d9b9bf34b5dffe054fb4712d17bc2b1a37954.png']])
Z([3,'recommend ellipsis'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'poi']],[1,'美团外卖这个商家不错，我很满意推荐给你～'],[1,'美团外卖这个商品不错，推荐给你~']]])
Z([3,'content'])
Z([3,'main-img'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dialogType']],[1,'poi']],[[6],[[7],[3,'poiInfo']],[3,'poi_picture']],[[6],[[7],[3,'productInfo']],[3,'product_pic']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'poiInfo',[[7],[3,'poiInfo']]],[[8],'productInfo',[[7],[3,'productInfo']]]],[[8],'mainImgBottomHeight',[[7],[3,'mainImgBottomHeight']]]],[[8],'firstTag',[[7],[3,'firstTag']]]],[[8],'secondTag',[[7],[3,'secondTag']]]],[[8],'thirdTag',[[7],[3,'thirdTag']]]],[[8],'underlinePriceVisible',[[7],[3,'underlinePriceVisible']]]])
Z([[2,'||'],[[7],[3,'dialogType']],[1,'poi']])
Z([3,'qrcode-box'])
Z([a,[3,'top: '],[[7],[3,'qrCodeLeftY']],[3,'rpx']])
Z([3,'qrcode-img'])
Z(z[9])
Z([[6],[[7],[3,'qrcodeInfo']],[3,'qrCodePosterUrl']])
Z([3,'tip-box'])
Z([3,'first-tip'])
Z([3,'打开微信'])
Z([3,'second-tip'])
Z([3,'长按或扫描查看'])
Z(z[2])
Z([3,'close-btn'])
Z([3,'main,sub_meituan,sub_waimai'])
Z([3,'poi'])
Z([3,'main-img-bottom-box'])
Z([a,[3,'height: '],[[7],[3,'mainImgBottomHeight']],z[6][5]])
Z([3,'main-img-bottom-name ellipsis'])
Z([a,[[6],[[7],[3,'poiInfo']],[3,'poi_name']]])
Z([3,'tag-box'])
Z([[7],[3,'firstTag']])
Z([3,'tag'])
Z([a,[[7],[3,'firstTag']]])
Z([[7],[3,'secondTag']])
Z(z[39])
Z([a,[[7],[3,'secondTag']]])
Z([3,'goods'])
Z(z[33])
Z([a,z[34][1],z[34][2],z[6][5]])
Z(z[35])
Z([a,[[6],[[7],[3,'productInfo']],[3,'product_name']]])
Z([3,'poi-box'])
Z([3,'poi-img'])
Z(z[9])
Z([[6],[[7],[3,'poiInfo']],[3,'poi_picture']])
Z([3,'poi-name ellipsis'])
Z([a,z[36][1]])
Z([3,'price-box'])
Z([[6],[[7],[3,'productInfo']],[3,'price_tips']])
Z([3,'prefix'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_tips']]])
Z([3,'current-price'])
Z([3,'#FF0041'])
Z([1,24])
Z([3,'bolder'])
Z([1,36])
Z([1,4])
Z([[6],[[7],[3,'productInfo']],[3,'price']])
Z([[6],[[7],[3,'productInfo']],[3,'price_suffix']])
Z([3,'suffix'])
Z([a,[[6],[[7],[3,'productInfo']],[3,'price_suffix']]])
Z([[2,'>'],[[6],[[7],[3,'productInfo']],[3,'cnt']],[1,1]])
Z(z[67])
Z([3,'/件'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'productInfo']],[3,'underline_price']],[[6],[[7],[3,'productInfo']],[3,'price']]],[[7],[3,'underlinePriceVisible']]])
Z([3,'#A4A5A6'])
Z(z[61])
Z([[6],[[7],[3,'productInfo']],[3,'underline_price']])
Z([3,'line-through'])
Z([[6],[[7],[3,'productInfo']],[3,'preferential_label']])
Z([3,'down-arrow-box'])
Z([3,'down-text'])
Z([3,'限时直降'])
Z([3,'#FFF'])
Z([1,18])
Z(z[62])
Z([1,28])
Z(z[77])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./sub-async-components-package/async-components/pop-group-a-poster/index.wxml'];d_[x[0]]={}
d_[x[0]]["poi"]=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var b=x[0]+':poi'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-poster/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',33,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',35,e,s,gg)
var oD=_oz(z,36,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',37,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,38,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',39,e,s,gg)
var cI=_oz(z,40,e,s,gg)
_(oH,cI)
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,41,e,s,gg)){hG.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',42,e,s,gg)
var lK=_oz(z,43,e,s,gg)
_(oJ,lK)
_(hG,oJ)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["goods"]=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var b=x[0]+':goods'
r.wxVkey=b
gg.f=$gdc(f_["./sub-async-components-package/async-components/pop-group-a-poster/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',45,'style',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',47,e,s,gg)
var fE=_oz(z,48,e,s,gg)
_(oD,fE)
_(oB,oD)
var cF=_n('view')
_rz(z,cF,'class',49,e,s,gg)
var hG=_mz(z,'image',['class',50,'mode',1,'src',2],[],e,s,gg)
_(cF,hG)
var oH=_n('view')
_rz(z,oH,'class',53,e,s,gg)
var cI=_oz(z,54,e,s,gg)
_(oH,cI)
_(cF,oH)
_(oB,cF)
var oJ=_n('view')
_rz(z,oJ,'class',55,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,56,e,s,gg)){lK.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',57,e,s,gg)
var oP=_oz(z,58,e,s,gg)
_(bO,oP)
_(lK,bO)
}
var xQ=_n('view')
_rz(z,xQ,'class',59,e,s,gg)
var oR=_mz(z,'basic-price',['color',60,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'marginRight',4,'price',5],[],e,s,gg)
_(xQ,oR)
_(oJ,xQ)
var aL=_v()
_(oJ,aL)
if(_oz(z,66,e,s,gg)){aL.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',67,e,s,gg)
var cT=_oz(z,68,e,s,gg)
_(fS,cT)
_(aL,fS)
}
var tM=_v()
_(oJ,tM)
if(_oz(z,69,e,s,gg)){tM.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',70,e,s,gg)
var oV=_oz(z,71,e,s,gg)
_(hU,oV)
_(tM,hU)
}
var eN=_v()
_(oJ,eN)
if(_oz(z,72,e,s,gg)){eN.wxVkey=1
var cW=_mz(z,'basic-price',['color',73,'integerFontSize',1,'price',2,'textDecoration',3],[],e,s,gg)
_(eN,cW)
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
eN.wxXCkey=3
_(oB,oJ)
var xC=_v()
_(oB,xC)
if(_oz(z,77,e,s,gg)){xC.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',78,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',79,e,s,gg)
var aZ=_oz(z,80,e,s,gg)
_(lY,aZ)
_(oX,lY)
var t1=_mz(z,'basic-price',['color',81,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],e,s,gg)
_(oX,t1)
_(xC,oX)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var fAE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cBE=_mz(z,'view',['catch:tap',2,'catch:touchmove',1,'class',2],[],e,s,gg)
_(fAE,cBE)
var hCE=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',7,e,s,gg)
var cEE=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(oDE,cEE)
var oFE=_n('view')
_rz(z,oFE,'class',11,e,s,gg)
var lGE=_oz(z,12,e,s,gg)
_(oFE,lGE)
_(oDE,oFE)
_(hCE,oDE)
var aHE=_n('view')
_rz(z,aHE,'class',13,e,s,gg)
var tIE=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(aHE,tIE)
var eJE=_v()
_(aHE,eJE)
var bKE=_oz(z,18,e,s,gg)
var oLE=_gd(x[0],bKE,e_,d_)
if(oLE){
var xME=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
eJE.wxXCkey=3
oLE(xME,xME,eJE,gg)
gg.f=cur_globalf
}
else _w(bKE,x[0],1,726)
_(hCE,aHE)
var oNE=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var fOE=_mz(z,'image',['class',21,'mode',1,'src',2],[],e,s,gg)
_(oNE,fOE)
_(hCE,oNE)
var cPE=_n('view')
_rz(z,cPE,'class',24,e,s,gg)
var hQE=_n('view')
_rz(z,hQE,'class',25,e,s,gg)
var oRE=_oz(z,26,e,s,gg)
_(hQE,oRE)
_(cPE,hQE)
var cSE=_n('view')
_rz(z,cSE,'class',27,e,s,gg)
var oTE=_oz(z,28,e,s,gg)
_(cSE,oTE)
_(cPE,cSE)
_(hCE,cPE)
_(fAE,hCE)
var lUE=_mz(z,'view',['bind:tap',29,'class',1,'packageType',2],[],e,s,gg)
_(fAE,lUE)
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.wxml'] = [$gwx6_XC_3, './sub-async-components-package/async-components/pop-group-a-poster/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.wxml'] = $gwx6_XC_3( './sub-async-components-package/async-components/pop-group-a-poster/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/pop-group-a-poster/index.wxss'] = setCssToHead([".",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"box{align-items:center;display:flex;flex-direction:column;justify-content:center;position:fixed;width:",[0,750],";z-index:1000}\n.",[1],"box,.",[1],"mask{bottom:0;left:0;top:0}\n.",[1],"mask{background-color:rgba(0,0,0,.7);position:absolute;right:0}\n.",[1],"poster-box{background-repeat:no-repeat;background-size:contain;height:",[0,905],";position:relative;width:",[0,620],"}\n.",[1],"avatar-box{align-items:center;display:flex;flex-direction:row}\n.",[1],"avatar{border-radius:",[0,24],";height:",[0,48],";margin-left:",[0,6],";margin-right:",[0,8],";margin-top:",[0,5],";overflow:hidden;width:",[0,48],"}\n.",[1],"recommend{color:#fff;font-size:",[0,28],";font-weight:700;margin-top:",[0,2],"}\n.",[1],"content{background-color:#fff;border-radius:",[0,28],";display:flex;flex-direction:column;margin:",[0,36]," ",[0,24]," 0}\n.",[1],"content,.",[1],"main-img{overflow:hidden;width:",[0,572],"}\n.",[1],"main-img{border-radius:",[0,28]," ",[0,28]," 0 0;height:",[0,430],"}\n.",[1],"main-img-bottom-box{background-color:#fff;border-radius:0 0 ",[0,28]," ",[0,28],";overflow:hidden;padding:0 ",[0,24],";position:relative;width:",[0,524],"}\n.",[1],"main-img-bottom-name{color:#222426;font-size:",[0,30],";margin-top:",[0,24],"}\n.",[1],"tag-box{align-items:center;display:flex;flex-direction:row;justify-content:center}\n.",[1],"tag{border:",[0,1]," solid rgba(255,60,38,.3);border-radius:",[0,9],";color:#ff3c26;flex-shrink:0;font-size:",[0,24],";font-weight:700;margin-right:",[0,8],";margin-top:",[0,24],";padding:",[0,6]," ",[0,8],"}\n.",[1],"poi-box{align-items:center;display:flex;justify-content:flex-start;margin-top:",[0,8],";position:relative;width:100%}\n.",[1],"poi-img{border:",[0,1]," solid #f1f1f2;border-radius:",[0,4],";height:",[0,28],";margin-right:",[0,8],";width:",[0,28],"}\n.",[1],"poi-name{color:#858687;font-size:",[0,24],";max-width:",[0,300],"}\n.",[1],"price-box{align-items:center;display:flex;margin-top:",[0,32],"}\n.",[1],"prefix,.",[1],"suffix{color:#ff0041;font-size:",[0,24],"}\n.",[1],"current-price{margin:0 ",[0,4],"}\n.",[1],"down-arrow-box{align-items:center;background-image:url(\x22https://p0.meituan.net/travelcube/622cc2605b825a120820fee6f587e0241826.png\x22);background-repeat:no-repeat;background-size:cover;display:flex;flex-direction:column;height:",[0,88],";justify-content:center;position:absolute;right:",[0,24],";top:",[0,100],";width:",[0,214],"}\n.",[1],"down-text{color:#fff;font-size:",[0,22],";font-weight:700;margin-left:",[0,6],"}\n.",[1],"qrcode-box{height:",[0,130],";left:",[0,241],";position:absolute;width:",[0,130],"}\n.",[1],"qrcode-img{height:",[0,120],";width:",[0,120],"}\n.",[1],"tip-box{bottom:",[0,58],";position:absolute;right:",[0,85],"}\n.",[1],"first-tip,.",[1],"second-tip{color:#fff;font-size:",[0,22],"}\n.",[1],"close-btn{background:url(\x22https://p0.meituan.net/ingee/f650275bda987cda0de48aa504a23026441.png\x22) no-repeat;background-position:50%;background-size:",[0,40]," ",[0,40],";border:",[0,1]," solid #fff;border-radius:",[0,72],";height:",[0,72],";margin-top:",[0,48],";width:",[0,72],";z-index:0}\n.",[1],"share-btn-box{background-color:#f5f5f5;border-radius:",[0,44]," ",[0,44]," 0 0;bottom:0;height:",[0,180],";overflow:hidden;position:absolute;width:",[0,750],"}\n.",[1],"share-btn{background-color:#fff;border-radius:",[0,40],";color:#191919;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin:",[0,32],";text-align:center;width:",[0,686],"}\n",],undefined,{path:"./sub-async-components-package/async-components/pop-group-a-poster/index.wxss"});
}$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'text'])
Z([a,[[7],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var tWE=_n('view')
_rz(z,tWE,'class',0,e,s,gg)
var eXE=_oz(z,1,e,s,gg)
_(tWE,eXE)
_(r,tWE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'] = [$gwx6_XC_4, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml'] = $gwx6_XC_4( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxss'] = setCssToHead([".",[1],"text{display:inline-block}\n",],undefined,{path:"./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/countdown/index.wxss"});
}$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-panel'])
Z([3,'price-limit-panel'])
Z([3,'price'])
Z([3,'unit'])
Z([3,'¥'])
Z([3,'value'])
Z([a,[[6],[[7],[3,'coupon']],[3,'coupon_value']]])
Z([[2,'!'],[[7],[3,'isOnlyOne']]])
Z([3,'limit'])
Z([a,[[6],[[7],[3,'coupon']],[3,'coupon_condition_text']]])
Z([3,'cutting-line-panel'])
Z([3,'cutting-line'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/ingee/afe19b11491cba2c1ab1d83cda0ad92e1249.png'])
Z([3,'title-countdown-panel'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'coupon']],[3,'coupon_name']]])
Z([3,'countdown'])
Z([[7],[3,'isOnlyOne']])
Z([a,z[9][1]])
Z([[7],[3,'leftSeconds']])
Z([3,'后失效'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var oZE=_n('view')
_rz(z,oZE,'class',0,e,s,gg)
var x1E=_n('view')
_rz(z,x1E,'class',1,e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',2,e,s,gg)
var c4E=_n('view')
_rz(z,c4E,'class',3,e,s,gg)
var h5E=_oz(z,4,e,s,gg)
_(c4E,h5E)
_(f3E,c4E)
var o6E=_n('view')
_rz(z,o6E,'class',5,e,s,gg)
var c7E=_oz(z,6,e,s,gg)
_(o6E,c7E)
_(f3E,o6E)
_(x1E,f3E)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,7,e,s,gg)){o2E.wxVkey=1
var o8E=_n('view')
_rz(z,o8E,'class',8,e,s,gg)
var l9E=_oz(z,9,e,s,gg)
_(o8E,l9E)
_(o2E,o8E)
}
o2E.wxXCkey=1
_(oZE,x1E)
var a0E=_n('view')
_rz(z,a0E,'class',10,e,s,gg)
var tAF=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(a0E,tAF)
_(oZE,a0E)
var eBF=_n('view')
_rz(z,eBF,'class',14,e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',15,e,s,gg)
var oDF=_oz(z,16,e,s,gg)
_(bCF,oDF)
_(eBF,bCF)
var xEF=_n('view')
_rz(z,xEF,'class',17,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,18,e,s,gg)){oFF.wxVkey=1
var fGF=_n('view')
var cHF=_oz(z,19,e,s,gg)
_(fGF,cHF)
_(oFF,fGF)
}
else{oFF.wxVkey=2
var hIF=_n('countdown')
_rz(z,hIF,'leftSeconds',20,e,s,gg)
_(oFF,hIF)
var oJF=_n('view')
var cKF=_oz(z,21,e,s,gg)
_(oJF,cKF)
_(oFF,oJF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
_(eBF,xEF)
_(oZE,eBF)
_(r,oZE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'] = [$gwx6_XC_5, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml'] = $gwx6_XC_5( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxss'] = setCssToHead([".",[1],"coupon-panel{border-radius:",[0,30],";display:flex;height:",[0,165],";margin:0 auto ",[0,10],";overflow:hidden;width:",[0,550],"}\n.",[1],"price-limit-panel{align-items:center;background-color:#fff;color:#ff2709;flex-direction:column;width:",[0,160],"}\n.",[1],"price,.",[1],"price-limit-panel{display:flex;justify-content:center}\n.",[1],"price{align-items:flex-end;font-weight:700;height:",[0,60],"}\n.",[1],"unit{font-size:",[0,36],";line-height:",[0,60],"}\n.",[1],"unit,.",[1],"value{display:inline-block}\n.",[1],"value{font-size:",[0,60],";line-height:",[0,80],"}\n.",[1],"limit{font-size:",[0,22],"}\n.",[1],"cutting-line-panel{background-color:#ff2709;width:",[0,15],"}\n.",[1],"cutting-line{height:100%;width:",[0,15],"}\n.",[1],"title-countdown-panel{align-items:flex-start;background-color:#fff;display:flex;flex-direction:column;justify-content:center;padding-left:",[0,20],";width:",[0,355],"}\n.",[1],"title{color:#222426;font-size:",[0,32],";font-weight:700;height:",[0,60],";line-height:",[0,60],";max-width:",[0,290],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"countdown{align-items:baseline;color:#575859;display:flex;font-family:Fira Mono,DejaVu Sans Mono,Menlo,Consolas,Liberation Mono,Monaco,Lucida Console,monospace;font-size:",[0,22],"}\n",],undefined,{path:"./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/components/coupon-card/index.wxss"});
}$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeDialog'])
Z([3,'dialog-panel'])
Z([3,'packet-panel'])
Z([a,[3,'height: '],[[7],[3,'backImgHeight']],[3,'rpx;']])
Z([3,'widthFix'])
Z([[7],[3,'backImg']])
Z([a,[3,'width: 710rpx; height: '],z[3][2],[3,'rpx; position: absolute;']])
Z([3,'blessing'])
Z([3,'恭喜获得'])
Z([3,'coupon-container'])
Z([1,true])
Z([a,z[3][1],[[7],[3,'couponContainerHeight']],z[3][3]])
Z([[7],[3,'couponList']])
Z([3,'coupon_id'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]])
Z([3,'btn-panel'])
Z([a,z[3][1],[[7],[3,'frontImgHeight']],z[3][3]])
Z(z[4])
Z([[7],[3,'frontImg']])
Z([a,[3,'width: 620rpx; height: '],z[17][2],[3,'rpx; position: absolute; bottom: 0;']])
Z([3,'btn'])
Z([a,[3,'bottom: '],[[7],[3,'btnBottomHeight']],[3,'rpx']])
Z([3,'clickUseBtn'])
Z([3,'btn-text'])
Z([3,'立即使用'])
Z(z[15])
Z([3,'countdown-btn'])
Z([[2,'-'],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'etime']],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'ctime']]])
Z([3,'后失效'])
Z([3,'clickCloseBtn'])
Z([3,'close-btn'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/ingee/a49527d0668ac9e6b2583eaab9d316f74165.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var lMF=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aNF=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var tOF=_mz(z,'image',['mode',4,'src',1,'style',2],[],e,s,gg)
_(aNF,tOF)
var ePF=_n('view')
_rz(z,ePF,'class',7,e,s,gg)
var bQF=_oz(z,8,e,s,gg)
_(ePF,bQF)
_(aNF,ePF)
var oRF=_mz(z,'scroll-view',['class',9,'scrollY',1,'style',2],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_mz(z,'coupon-card',['coupon',14,'isOnlyOne',1],[],cVF,fUF,gg)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=4
_2z(z,12,oTF,e,s,gg,xSF,'item','index','coupon_id')
_(aNF,oRF)
var oZF=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var l1F=_mz(z,'image',['mode',18,'src',1,'style',2],[],e,s,gg)
_(oZF,l1F)
var a2F=_mz(z,'view',['class',21,'style',1],[],e,s,gg)
var e4F=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var b5F=_oz(z,25,e,s,gg)
_(e4F,b5F)
_(a2F,e4F)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,26,e,s,gg)){t3F.wxVkey=1
var o6F=_n('view')
_rz(z,o6F,'class',27,e,s,gg)
var x7F=_n('countdown')
_rz(z,x7F,'leftSeconds',28,e,s,gg)
_(o6F,x7F)
var o8F=_n('view')
var f9F=_oz(z,29,e,s,gg)
_(o8F,f9F)
_(o6F,o8F)
_(t3F,o6F)
}
t3F.wxXCkey=1
t3F.wxXCkey=3
_(oZF,a2F)
_(aNF,oZF)
_(lMF,aNF)
var c0F=_mz(z,'image',['bindtap',30,'class',1,'mode',2,'src',3],[],e,s,gg)
_(lMF,c0F)
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = [$gwx6_XC_6, './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = $gwx6_XC_6( './sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxss'] = setCssToHead([".",[1],"dialog-panel{align-items:center;background-color:rgba(0,0,0,.7);bottom:0;display:flex;flex-direction:column;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"packet-panel{position:relative;width:",[0,710],"}\n.",[1],"blessing{color:#fffdda;font-size:",[0,50],";font-weight:700;margin-bottom:",[0,80],";text-align:center}\n.",[1],"coupon-container{margin:0 auto;position:relative;width:",[0,550],"}\n.",[1],"coupon-item-container{margin-bottom:",[0,10],"}\n.",[1],"btn-panel{bottom:0;width:",[0,650],"}\n.",[1],"btn,.",[1],"btn-panel{left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"btn{align-items:center;background-image:linear-gradient(-46deg,#fbd83c,#ffe876);border-radius:",[0,70],";display:flex;height:",[0,120],";justify-content:center;margin:0 auto;width:",[0,500],"}\n.",[1],"btn-text{color:#222426;font-size:",[0,44],";font-weight:700}\n.",[1],"countdown-btn{align-items:baseline;background-image:linear-gradient(140deg,#fff,#fff5c6 82%);border-radius:",[0,100]," ",[0,100]," ",[0,100]," ",[0,24],";color:#ff3316;display:flex;font-family:Fira Mono,DejaVu Sans Mono,Menlo,Consolas,Liberation Mono,Monaco,Lucida Console,monospace;font-size:",[0,22],";padding:",[0,12],";position:absolute;right:",[0,-12],";top:",[0,-45],"}\n.",[1],"close-btn{height:",[0,80],";margin:",[0,70]," auto 0;width:",[0,80],"}\n",],undefined,{path:"./sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxss"});
}$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-canvas-2'])
Z([3,'position: absolute; top: 0px; left: -9999px; width: 375px; height: 300px;'])
Z([3,'2d'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./sub-async-components-package/async-components/share-canvas-2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var oBG=_mz(z,'canvas',['id',0,'style',1,'type',1],[],e,s,gg)
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.wxml'] = [$gwx6_XC_7, './sub-async-components-package/async-components/share-canvas-2/index.wxml'];else __wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.wxml'] = $gwx6_XC_7( './sub-async-components-package/async-components/share-canvas-2/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/async-components/share-canvas-2/index.wxss'] = setCssToHead([".",[1],"box{align-items:center;display:flex;flex-direction:column;justify-content:center;position:fixed;width:",[0,750],";z-index:1000}\n.",[1],"box,.",[1],"mask{bottom:0;left:0;top:0}\n.",[1],"mask{background-color:rgba(0,0,0,.7);position:absolute;right:0}\n",],undefined,{path:"./sub-async-components-package/async-components/share-canvas-2/index.wxss"});
}$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'panel'])
Z([3,'分包异步化'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./sub-async-components-package/pages/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var oDG=_n('view')
_rz(z,oDG,'class',0,e,s,gg)
var lEG=_oz(z,1,e,s,gg)
_(oDG,lEG)
_(r,oDG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-async-components-package/pages/index.wxml'] = [$gwx6_XC_8, './sub-async-components-package/pages/index.wxml'];else __wxAppCode__['sub-async-components-package/pages/index.wxml'] = $gwx6_XC_8( './sub-async-components-package/pages/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-async-components-package/pages/index.wxss'] = setCssToHead([".",[1],"panel{display:block}\n",],undefined,{path:"./sub-async-components-package/pages/index.wxss"});
}