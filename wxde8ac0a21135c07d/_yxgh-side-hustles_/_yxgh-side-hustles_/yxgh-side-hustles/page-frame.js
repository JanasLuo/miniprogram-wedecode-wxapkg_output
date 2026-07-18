var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/custom-selector/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/list-filters/area-selector/index',{"component":true,"usingComponents":{"bdea":"../../custom-selector/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/list-filters/category-selector/index',{"component":true,"usingComponents":{"bdea":"../../custom-selector/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/offline/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/sku-card/index',{"component":true,"usingComponents":{"fdaf":"../../adaptor/components/share-sku-btn/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/components/supply-card-list/index',{"component":true,"usingComponents":{"dcdj":"./components/supply-card-single/index","ffaf":"./components/supply-card-aggregated/index","bbea":"../sku-card/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/index',{"backgroundTextStyle":"light","navigationBarTextStyle":"white","enablePullDownRefresh":true,"navigationBarTitleText":"副业赚钱","backgroundColor":"#e60655","navigationStyle":"custom","usingComponents":{"dggb":"./components/offline/index","deij":"./components/supply-card-list/index"}});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/skuList',{"usingComponents":{"dggb":"./components/offline/index","dadh":"./skuList/components/sku-card-list/index","icfh":"./components/list-filters/area-selector/index","eegd":"./components/list-filters/category-selector/index"},"navigationBarTitleText":"","onReachBottomDistance":5});__wxCodeSpace__.addComponentStaticConfig('yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index',{"component":true,"usingComponents":{"bbea":"../../../components/sku-card/index"}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103 || [];
__WXML_GLOBAL__.ops_set.$gwx103=z;
__WXML_GLOBAL__.ops_init.$gwx103=true;
var nv_require=function(){var nnm={"p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs":np_0,"p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs":np_1,"p_./yxgh-side-hustles/utils/wxs/logger.wxs":np_2,"p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs":np_3,"p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml']['util']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml']['util']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']={};
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['fen2Yuan'] =f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['fen2Yuan']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['util'] =f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] || nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['util']();
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['formatPrice'] =f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs'] || nv_require("p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs");
f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml']['formatPrice']();

f_['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs'] = nv_require("p_./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_e = nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs")();var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs")();function nv_s(nv_s){if (nv_s <= 0)return("");;var nv_t = nv_r.nv_subZeroAndDot(nv_e(nv_s)).nv_split(".")[(1)];if (nv_t && nv_t > 0){return("." + nv_t)} else {return("")}};function nv_t(nv_s){if (nv_s <= 0)return(0);;return(nv_r.nv_subZeroAndDot(nv_e(nv_s)).nv_split(".")[(0)])};nv_module.nv_exports = ({"nv_skuPriceFen":nv_s,"nv_skuPriceYuan":nv_t,});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/fen2Yuan.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_e = nv_require("p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs")();var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs")();nv_module.nv_exports = nv_exports = function nv_s(nv_t,nv_o){if (nv_o === void(0)){nv_o = 2};return("number" != typeof nv_t ? (nv_r.nv_error("❌ fen2Yuan只接受传入number类型参数！") , nv_t):nv_e(nv_t / 100,nv_o))};return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/logger.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = nv_exports = ({"nv_error":nv_console.nv_error || nv_console.nv_log,"nv_warn":nv_console.nv_warn || nv_console.nv_log,"nv_info":nv_console.nv_info || nv_console.nv_log,"nv_log":nv_console.nv_log,});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/subZeroAndDot.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_subZeroAndDot":function nv_o(nv_t){return(nv_parseFloat(nv_t).nv_toString())},});return nv_module.nv_exports;}

f_['./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs'] = nv_require("p_./yxgh-side-hustles/utils/wxs/toRoundFixed.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_r = nv_require("p_./yxgh-side-hustles/utils/wxs/logger.wxs")();nv_module.nv_exports = nv_exports = function nv_e(nv_t,nv_n){if (nv_n === void(0)){nv_n = 0};return((function (nv_e){if ("number" != typeof nv_e || "number" != typeof nv_n)return(nv_r.nv_error("❌ 参数必须传入number类型！") , "");;var nv_e = nv_e.nv_toString();var nv_t = nv_e.nv_indexOf(".");var nv_o = "";if (nv_t < 0){for(var nv_s = 0;nv_s < nv_n;nv_s++)nv_o += "0";return(nv_e + "." + nv_o)};var nv_i = nv_e.nv_length - 1 - nv_t;if (nv_i <= nv_n){for(nv_s = 0;nv_s < nv_n - nv_i;nv_s++)nv_o += "0";return(nv_e + nv_o)};var nv_u = nv_e.nv_split("");var nv_f = nv_t + nv_n;if (4 < nv_u[((nt_0=(nv_f + 1),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])for(nv_f === nv_t && --nv_f , nv_u[((nt_1=(nv_f),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = nv_parseInt(nv_u[((nt_2=(nv_f),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]) + 1;0 < nv_f && 10 === nv_u[((nt_3=(nv_f),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))];)nv_u[((nt_4=(nv_f),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] = 0 , --nv_f === nv_t && --nv_f , nv_u[((nt_5=(nv_f),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_parseInt(nv_u[((nt_6=(nv_f),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]) + 1;;return(0 === nv_n && nv_n-- , nv_u.nv_slice(0,nv_t + nv_n + 1).nv_join(""))}(nv_t)))};return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx103();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./yxgh-side-hustles/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/yxgh-side-hustles/');$gwx103_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_0 || [];
function gz$gwx103_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'button-mtpt button-reset'])
Z([[7],[3,'index']])
Z([[7],[3,'skuItem']])
Z([[7],[3,'supplyId']])
Z([[6],[[7],[3,'ESupplyOrganizeType']],[3,'SINGLE']])
Z([3,'share'])
Z([3,'分享赚钱'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_0=true;
var x=['./yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_0_1()
var oB=_mz(z,'button',['class',0,'data-index',1,'data-sku-item',1,'data-supply-id',2,'data-type',3,'openType',4],[],e,s,gg)
var xC=_oz(z,6,e,s,gg)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'] = [$gwx103_XC_0, './yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml'] = $gwx103_XC_0( './yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxss'] = setCssToHead([".",[1],"button-mtpt{background:#ffd900;border-radius:",[0,35],";bottom:0;color:#191919;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,50],";line-height:",[0,33],";overflow:hidden;padding:",[0,9]," ",[0,24],";position:absolute;right:0;text-align:center;white-space:nowrap;width:",[0,144],"}\n.",[1],"button-reset:after{border:none}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/adaptor/components/share-sku-btn/index.wxss"});
}$gwx103_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_1 || [];
function gz$gwx103_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleFilterTap'])
Z([a,[3,'filter '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'']]])
Z([3,'label'])
Z([a,[[2,'||'],[[7],[3,'labelForDisplay']],[[7],[3,'placeholder']]]])
Z([3,'展开按钮'])
Z([a,[3,'expand '],[[2,'?:'],[[7],[3,'isActivated']],[1,'reverse'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[7],[3,'solidOrangeDownArrowImg']],[[7],[3,'solidDownArrowImg']]])
Z([[2,'>'],[[6],[[7],[3,'options']],[3,'length']],[1,0]])
Z([1,true])
Z([a,[3,'popup '],[[2,'?:'],[[7],[3,'isActivated']],[1,'visible'],[1,'']]])
Z([3,'content'])
Z([[7],[3,'isCascade']])
Z([3,'option-container'])
Z([3,'option-list main'])
Z(z[8])
Z([3,'option'])
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'handleSelect'])
Z([a,[3,'option '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[[2,'==='],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'value']],[[6],[[7],[3,'option']],[3,'value']]]],[1,'selected'],[1,'']]])
Z([1,0])
Z([[2,'!'],[[6],[[7],[3,'option']],[3,'children']]])
Z([[7],[3,'option']])
Z([a,[[6],[[7],[3,'option']],[3,'label']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'children']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'children']],[3,'length']],[1,0]]])
Z([3,'option-list secondary'])
Z(z[8])
Z(z[15])
Z([[6],[[6],[[7],[3,'selectedPathNodes']],[1,0]],[3,'children']])
Z(z[17])
Z(z[18])
Z([a,z[19][1],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'selectedPathNodes']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'selectedPathNodes']],[1,1]],[3,'value']],[[6],[[7],[3,'option']],[3,'value']]]],[1,'selected'],[1,'']]])
Z([1,1])
Z(z[21])
Z(z[22])
Z([a,z[23][1]])
Z([3,'option-list-wrap'])
Z(z[8])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([a,z[19][1],z[19][2]])
Z(z[20])
Z(z[21])
Z(z[22])
Z([a,z[23][1]])
Z([3,'handleMaskTap'])
Z([3,'mask fill'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_1=true;
var x=['./yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_1_1()
var cF=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var hG=_n('text')
_rz(z,hG,'class',2,e,s,gg)
var oH=_oz(z,3,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_mz(z,'image',['alt',4,'class',1,'src',2],[],e,s,gg)
_(cF,cI)
_(r,cF)
var fE=_v()
_(r,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var oJ=_mz(z,'view',['catch:touchmove',8,'class',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',12,e,s,gg)
var bO=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['bind:tap',18,'class',1,'data-depth',2,'data-is-leaf',3,'data-item',4],[],fS,oR,gg)
var cW=_n('text')
var oX=_oz(z,23,fS,oR,gg)
_(cW,oX)
_(oV,cW)
_(cT,oV)
return cT
}
oP.wxXCkey=2
_2z(z,16,xQ,e,s,gg,oP,'option','index','index')
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,24,e,s,gg)){eN.wxVkey=1
var lY=_mz(z,'scroll-view',['class',25,'scrollY',1],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'view',['bind:tap',30,'class',1,'data-depth',2,'data-is-leaf',3,'data-item',4],[],b3,e2,gg)
var f7=_n('text')
var c8=_oz(z,35,b3,e2,gg)
_(f7,c8)
_(o6,f7)
_(o4,o6)
return o4
}
aZ.wxXCkey=2
_2z(z,28,t1,e,s,gg,aZ,'option','index','index')
_(eN,lY)
}
eN.wxXCkey=1
eN.wxXCkey=3
_(aL,tM)
}
else{aL.wxVkey=2
var h9=_mz(z,'scroll-view',['class',36,'scrollY',1],[],e,s,gg)
var o0=_v()
_(h9,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_mz(z,'view',['bind:tap',41,'class',1,'data-depth',2,'data-is-leaf',3,'data-item',4],[],lCB,oBB,gg)
var bGB=_n('text')
var oHB=_oz(z,46,lCB,oBB,gg)
_(bGB,oHB)
_(eFB,bGB)
_(aDB,eFB)
return aDB
}
o0.wxXCkey=2
_2z(z,39,cAB,e,s,gg,o0,'option','index','index')
_(aL,h9)
}
aL.wxXCkey=1
aL.wxXCkey=3
aL.wxXCkey=3
_(oJ,lK)
var xIB=_mz(z,'view',['bind:tap',47,'class',1],[],e,s,gg)
_(oJ,xIB)
_(fE,oJ)
}
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'] = [$gwx103_XC_1, './yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/custom-selector/index.wxml'] = $gwx103_XC_1( './yxgh-side-hustles/pages/index/components/custom-selector/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/custom-selector/index.wxss'] = setCssToHead(["body{--filter-height:",[0,74],"}\n.",[1],"filter{align-items:center;box-sizing:border-box;display:flex;flex-grow:0;flex-shrink:0;height:var(--filter-height);justify-content:center;width:50vw}\n.",[1],"filter .",[1],"label{color:#585d66;font-family:PingFangSC-Regular;font-size:",[0,26],";text-align:center}\n.",[1],"filter .",[1],"expand{height:",[0,30],";width:",[0,30],"}\n.",[1],"filter .",[1],"reverse{transform:rotate(-180deg)}\n.",[1],"filter.",[1],"selected .",[1],"label{color:#f50}\n.",[1],"popup{background-color:rgba(0,0,0,.7);bottom:0;display:flex;flex-direction:column;left:",[0,999],";position:fixed;right:",[0,999],";top:calc(var(--filter-height) - ",[0,2],");z-index:999}\n.",[1],"popup.",[1],"visible{left:",[0,0],";right:",[0,0],"}\n.",[1],"content{background-color:#fff;border-radius:0 0 ",[0,24]," ",[0,24],";flex-grow:0;flex-shrink:0;height:50vh;overflow:hidden;width:100vw}\n.",[1],"content .",[1],"option-list-wrap{flex-direction:column;height:50vh;overflow-y:auto}\n.",[1],"content .",[1],"option-list-wrap,.",[1],"content .",[1],"option-list-wrap .",[1],"option{align-items:center;display:flex;justify-content:flex-start;width:100%}\n.",[1],"content .",[1],"option-list-wrap .",[1],"option{box-sizing:border-box;color:#585d66;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,100],";padding:",[0,30],"}\n.",[1],"content .",[1],"option-list-wrap .",[1],"option.",[1],"selected{color:#121924;font-family:PingFangSC-Semibold;font-weight:700}\n.",[1],"content .",[1],"option-container{display:flex;flex-direction:row;height:50vh;justify-content:flex-start;width:100%}\n.",[1],"content .",[1],"option-container .",[1],"option-list{height:50vh;overflow-y:auto}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"main{align-items:center;background-color:#f5f6f7;display:flex;flex-direction:column;flex-grow:0;flex-shrink:0;justify-content:flex-start;width:",[0,280],"}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"main .",[1],"option{align-items:center;color:#585d66;display:flex;flex-grow:0;flex-shrink:0;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,100],";justify-content:center;position:relative;width:",[0,280],"}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"main .",[1],"option.",[1],"selected{background:#fffae5;color:#121924;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:700}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"main .",[1],"option.",[1],"selected:after{background:#ffd900;border-radius:",[0,4],";content:\x22\x22;height:",[0,44],";left:0;position:absolute;top:50%;transform:translateY(-50%);width:",[0,8],"}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"secondary{align-items:center;background-color:#fff;display:flex;flex-direction:column;flex-grow:1;flex-shrink:1;justify-content:flex-start;width:50%}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"secondary .",[1],"option{align-items:center;box-sizing:border-box;color:#585d66;display:flex;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,100],";justify-content:flex-start;padding:",[0,30],";width:100%}\n.",[1],"content .",[1],"option-container .",[1],"option-list.",[1],"secondary .",[1],"option.",[1],"selected{color:#121924;font-family:PingFangSC-Semibold;font-weight:700}\n.",[1],"mask.",[1],"fill{flex-grow:1;flex-shrink:1;width:100vw}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./yxgh-side-hustles/pages/index/components/custom-selector/index.wxss:1:1)",{path:"./yxgh-side-hustles/pages/index/components/custom-selector/index.wxss"});
}$gwx103_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_2 || [];
function gz$gwx103_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'isActivated']])
Z([1,true])
Z([[7],[3,'lxMCBid']])
Z([[7],[3,'lxMVBid']])
Z([3,'area'])
Z([[7],[3,'computedOptions']])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_2=true;
var x=['./yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_2_1()
var fKB=_mz(z,'bdea',['bind:change',0,'bind:close',1,'bind:focused',1,'isActivated',2,'isCascade',3,'lxMCBid',4,'lxMVBid',5,'name',6,'options',7,'placeholder',8],[],e,s,gg)
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = [$gwx103_XC_2, './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = $gwx103_XC_2( './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxss'] = setCssToHead([],undefined,{path:"./yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxss"});
}$gwx103_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_3 || [];
function gz$gwx103_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'isActivated']])
Z([1,false])
Z([[7],[3,'lxMCBid']])
Z([[7],[3,'lxMVBid']])
Z([3,'category'])
Z([[7],[3,'computedOptions']])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_3=true;
var x=['./yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_3_1()
var hMB=_mz(z,'bdea',['bind:change',0,'bind:close',1,'bind:focused',1,'isActivated',2,'isCascade',3,'lxMCBid',4,'lxMVBid',5,'name',6,'options',7,'placeholder',8],[],e,s,gg)
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'] = [$gwx103_XC_3, './yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml'] = $gwx103_XC_3( './yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxss'] = setCssToHead([],undefined,{path:"./yxgh-side-hustles/pages/index/components/list-filters/category-selector/index.wxss"});
}$gwx103_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_4 || [];
function gz$gwx103_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'canScroll']],[1,''],[1,false]])
Z([3,'offline-container'])
Z([3,'offline'])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[7],[3,'offlineImage']])
Z([3,'desc'])
Z([3,'网络出问题了，请检查一下再试试'])
Z([3,'onRefresh'])
Z([3,'refresh-btn'])
Z([3,'重新加载'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_4=true;
var x=['./yxgh-side-hustles/pages/index/components/offline/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_4_1()
var cOB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oPB=_n('view')
_rz(z,oPB,'class',2,e,s,gg)
var lQB=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oPB,lQB)
var aRB=_n('view')
_rz(z,aRB,'class',6,e,s,gg)
var tSB=_oz(z,7,e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var eTB=_mz(z,'button',['bindtap',8,'class',1],[],e,s,gg)
var bUB=_oz(z,10,e,s,gg)
_(eTB,bUB)
_(oPB,eTB)
_(cOB,oPB)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/offline/index.wxml'] = [$gwx103_XC_4, './yxgh-side-hustles/pages/index/components/offline/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/offline/index.wxml'] = $gwx103_XC_4( './yxgh-side-hustles/pages/index/components/offline/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/offline/index.wxss'] = setCssToHead([".",[1],"offline-container{background:#fff;bottom:0;left:0;position:fixed;right:0;top:0;white-space:pre-wrap}\n.",[1],"offline-container,.",[1],"offline-container .",[1],"offline{align-items:center;display:flex;justify-content:center}\n.",[1],"offline-container .",[1],"offline{flex-flow:column nowrap}\n.",[1],"offline-container .",[1],"offline .",[1],"img{height:",[0,220],";margin-bottom:",[0,28],";width:",[0,300],"}\n.",[1],"offline-container .",[1],"offline .",[1],"desc{color:#909399;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-bottom:",[0,30],";text-align:center}\n.",[1],"offline-container .",[1],"offline .",[1],"refresh-btn{background-color:#ffd800;border-radius:",[0,44],";color:rgba(0,0,0,.8);font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;font-weight:700;height:",[0,68],";line-height:",[0,44],";padding:",[0,14]," ",[0,30],"}\n.",[1],"offline-container .",[1],"offline .",[1],"refresh-btn:after{border:none}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/components/offline/index.wxss"});
}$gwx103_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_5 || [];
function gz$gwx103_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardClick'])
Z([a,[3,'card-container report-card-mv '],[[2,'?:'],[[7],[3,'isEmbed']],[1,'embed'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'processedSkuItem']],[[6],[[7],[3,'processedSkuItem']],[3,'skuId']]])
Z([3,'商品图片'])
Z([3,'img'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'itemImageUrl']])
Z([3,'info'])
Z([3,'header'])
Z([a,[[6],[[7],[3,'processedSkuItem']],[3,'name']]])
Z([[6],[[7],[3,'processedSkuItem']],[3,'referUrl']])
Z([3,'right-arrow-img'])
Z([[7],[3,'rightArrowImg']])
Z([3,'bottom'])
Z([3,'tips'])
Z([3,'tips-money'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'incomeAmountStr']])
Z([3,'money-tag'])
Z([3,'amount'])
Z([3,'约赚'])
Z([3,'number'])
Z([a,[3,'¥'],[[6],[[7],[3,'processedSkuItem']],[3,'incomeAmountStr']]])
Z([[6],[[7],[3,'processedSkuItem']],[3,'incomeRate']])
Z([3,'rate'])
Z([a,[[6],[[7],[3,'processedSkuItem']],[3,'incomeRate']],[3,'推广费率']])
Z([[2,'!'],[[6],[[7],[3,'processedSkuItem']],[3,'referUrl']]])
Z([3,'triangle'])
Z([[6],[[7],[3,'processedSkuItem']],[3,'distance']])
Z([3,'tips-distance'])
Z([3,'tips-distance-img'])
Z([[7],[3,'skuDistanceImg']])
Z([a,[[6],[[7],[3,'processedSkuItem']],[3,'distance']]])
Z([3,'money'])
Z(z[21][1])
Z([3,'yuan'])
Z([a,[[6],[[7],[3,'processedSkuItem']],[3,'salesPriceYuan']]])
Z([a,[3,'.'],[[6],[[7],[3,'processedSkuItem']],[3,'salesPriceFen']]])
Z([[6],[[7],[3,'processedSkuItem']],[3,'discount']])
Z([3,'money-discount'])
Z([a,[[6],[[7],[3,'processedSkuItem']],[3,'discount']]])
Z([[6],[[7],[3,'processedSkuItem']],[3,'originalPriceByFen']])
Z([3,'money-original'])
Z([a,[3,'￥'],[[12],[[6],[[7],[3,'util']],[3,'subZeroAndDot']],[[5],[[12],[[7],[3,'fen2Yuan']],[[5],[[6],[[7],[3,'processedSkuItem']],[3,'originalPriceByFen']]]]]]])
Z([3,'share-button'])
Z([3,'share-sku-btn'])
Z(z[2])
Z([[7],[3,'processedSkuItem']])
Z([[7],[3,'supplyId']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_5=true;
var x=['./yxgh-side-hustles/pages/index/components/sku-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_5_1()
var xWB=_mz(z,'view',['bindtap',0,'class',1,'data-index',1,'data-sku-id',2],[],e,s,gg)
var oXB=_mz(z,'image',['alt',4,'class',1,'src',2],[],e,s,gg)
_(xWB,oXB)
var fYB=_n('view')
_rz(z,fYB,'class',7,e,s,gg)
var cZB=_n('view')
_rz(z,cZB,'class',8,e,s,gg)
var o2B=_oz(z,9,e,s,gg)
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,10,e,s,gg)){h1B.wxVkey=1
var c3B=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(h1B,c3B)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
_(fYB,cZB)
var o4B=_n('view')
_rz(z,o4B,'class',13,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',14,e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',15,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,16,e,s,gg)){e8B.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',17,e,s,gg)
var oBC=_n('view')
_rz(z,oBC,'class',18,e,s,gg)
var fCC=_oz(z,19,e,s,gg)
_(oBC,fCC)
var cDC=_n('text')
_rz(z,cDC,'class',20,e,s,gg)
var hEC=_oz(z,21,e,s,gg)
_(cDC,hEC)
_(oBC,cDC)
_(o0B,oBC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,22,e,s,gg)){xAC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',23,e,s,gg)
var cGC=_oz(z,24,e,s,gg)
_(oFC,cGC)
_(xAC,oFC)
}
xAC.wxXCkey=1
_(e8B,o0B)
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,25,e,s,gg)){b9B.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',26,e,s,gg)
_(b9B,oHC)
}
e8B.wxXCkey=1
b9B.wxXCkey=1
_(l5B,t7B)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,27,e,s,gg)){a6B.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',28,e,s,gg)
var aJC=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(lIC,aJC)
var tKC=_oz(z,31,e,s,gg)
_(lIC,tKC)
_(a6B,lIC)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o4B,l5B)
var eLC=_n('view')
_rz(z,eLC,'class',32,e,s,gg)
var xOC=_n('view')
var oPC=_oz(z,33,e,s,gg)
_(xOC,oPC)
var fQC=_n('text')
_rz(z,fQC,'class',34,e,s,gg)
var cRC=_oz(z,35,e,s,gg)
_(fQC,cRC)
_(xOC,fQC)
var hSC=_oz(z,36,e,s,gg)
_(xOC,hSC)
_(eLC,xOC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,37,e,s,gg)){bMC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',38,e,s,gg)
var cUC=_oz(z,39,e,s,gg)
_(oTC,cUC)
_(bMC,oTC)
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,40,e,s,gg)){oNC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',41,e,s,gg)
var lWC=_oz(z,42,e,s,gg)
_(oVC,lWC)
_(oNC,oVC)
}
bMC.wxXCkey=1
oNC.wxXCkey=1
_(o4B,eLC)
_(fYB,o4B)
var aXC=_mz(z,'fdaf',['class',43,'id',1,'index',2,'skuItem',3,'supplyId',4],[],e,s,gg)
_(fYB,aXC)
_(xWB,fYB)
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/sku-card/index.wxml'] = [$gwx103_XC_5, './yxgh-side-hustles/pages/index/components/sku-card/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/sku-card/index.wxml'] = $gwx103_XC_5( './yxgh-side-hustles/pages/index/components/sku-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/sku-card/index.wxss'] = setCssToHead([".",[1],"card-container{border-bottom:1px solid #eee;display:flex;height:",[0,230],";justify-content:flex-start;margin:0 ",[0,24],";padding:",[0,24]," 0;width:",[0,702],"}\n.",[1],"card-container .",[1],"img{border-radius:",[0,12],";flex-grow:0;flex-shrink:0;height:",[0,230],";margin-right:",[0,18],";width:",[0,230],"}\n.",[1],"card-container .",[1],"info{display:flex;flex-direction:column;flex-grow:1;flex-shrink:0;height:",[0,230],";justify-content:space-between;position:relative;width:",[0,200],"}\n.",[1],"card-container .",[1],"info .",[1],"header{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#191919;display:-webkit-box;font-size:",[0,30],";font-weight:700;line-height:",[0,42],";overflow:hidden}\n.",[1],"card-container .",[1],"info .",[1],"right-arrow-img{display:inline-block;height:",[0,26],";width:",[0,26],"}\n.",[1],"card-container .",[1],"info .",[1],"tips-money .",[1],"money-tag{align-items:center;background-color:#f20000;border:1px solid #f20000;border-radius:",[0,6],";display:flex;flex-direction:row;font-size:",[0,24],";letter-spacing:0;overflow:hidden;width:fit-content}\n.",[1],"card-container .",[1],"info .",[1],"tips-money .",[1],"money-tag .",[1],"amount{color:#fff;font-weight:700;padding:",[0,0]," ",[0,6],"}\n.",[1],"card-container .",[1],"info .",[1],"tips-money .",[1],"money-tag .",[1],"rate{background:#fff;color:#f20000;padding:",[0,0]," ",[0,6],"}\n.",[1],"card-container .",[1],"info .",[1],"tips-money .",[1],"triangle{border-bottom:",[0,8]," solid transparent;border-top:",[0,8]," solid transparent;border-color:#f20000 transparent transparent;border-style:solid;border-width:",[0,9]," ",[0,8]," ",[0,5],";height:0;margin-left:",[0,36],";width:",[0,1],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom{display:flex;flex-direction:column}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"tips{display:flex;justify-content:space-between;margin-bottom:",[0,12],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"tips-distance{align-items:center;color:#909399;display:flex;font-size:",[0,24],";height:",[0,33],";justify-content:center;letter-spacing:0;width:",[0,144],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"tips-distance .",[1],"tips-distance-img{height:",[0,22],";margin-bottom:",[0,3],";margin-right:",[0,2],";width:",[0,22],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"money{align-items:baseline;color:red;display:flex;font-size:",[0,28],";font-weight:700;height:",[0,50],";line-height:",[0,40],";width:",[0,320],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"money .",[1],"yuan{font-size:",[0,42],";line-height:",[0,50],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"money .",[1],"amount{background:#f20000;border-radius:6px;color:#fff;font-size:",[0,24],";font-weight:700;height:",[0,37],";letter-spacing:0;line-height:",[0,37],";margin-left:",[0,6],";padding:",[0,2]," ",[0,6],"}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"money .",[1],"money-discount{border:",[0,1]," solid rgba(242,0,0,.18);border-radius:",[0,8],";color:#f20000;font-size:",[0,22],";font-weight:400;height:",[0,32],";letter-spacing:0;line-height:",[0,32],";margin-left:",[0,6],";padding:",[0,0]," ",[0,8],";text-align:center}\n.",[1],"card-container .",[1],"info .",[1],"bottom .",[1],"money .",[1],"money-original{color:#909399;font-size:",[0,28],";font-weight:400;letter-spacing:0;margin-left:",[0,12],";text-decoration:line-through}\n.",[1],"card-container .",[1],"info .",[1],"share-button{bottom:0;position:absolute;right:0}\n.",[1],"card-container.",[1],"embed{background-color:#fff;border-radius:",[0,12],";box-sizing:border-box;height:",[0,255],";margin:0 auto;padding:",[0,12]," ",[0,24]," ",[0,12]," ",[0,12],";width:",[0,710],"}\n.",[1],"card-container.",[1],"embed .",[1],"img{border-radius:",[0,8],"}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/components/sku-card/index.wxss"});
}$gwx103_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_6 || [];
function gz$gwx103_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'supply-card supply-mv '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'normal']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Fixed']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Normal']]])
Z([[6],[[7],[3,'supplyInfo']],[3,'supplyId']])
Z([[7],[3,'index']])
Z([[7],[3,'isSelected']])
Z([[6],[[7],[3,'supplyInfo']],[3,'sourceType']])
Z([[6],[[7],[3,'supplyInfo']],[3,'type']])
Z([3,'aggregate-banner'])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'aggregateActivitySupply']],[3,'activityImageUrl']])
Z([3,'activity-img'])
Z([3,'aspectFill'])
Z(z[8])
Z([3,'supply-info'])
Z([3,'info-header'])
Z([3,'supply-title'])
Z([a,[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'title']]])
Z([3,'openExplainPopup'])
Z([3,'supply-explain'])
Z([3,'推广说明'])
Z([3,'arrow'])
Z([[7],[3,'rightGrayArrow']])
Z([3,'info-detail'])
Z([3,'detail-content'])
Z([a,[3,'supply-desc '],[[2,'?:'],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'desc']],[1,'visible'],[1,'']]])
Z([a,[[2,'||'],[[7],[3,'localIncomeTag']],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'desc']]]])
Z([3,'supply-time'])
Z([a,[[2,'||'],[[7],[3,'localEffectiveTimeDesc']],[1,'有效期：长期有效']]])
Z([3,'onButtonTap'])
Z([3,'share-btn-mtpt button-reset'])
Z(z[3])
Z(z[2])
Z(z[6])
Z([3,'share'])
Z([3,'推广赚更多'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_6=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_6_1()
var eZC=_mz(z,'view',['class',0,'data-position-type',1,'data-supply-id',1,'data-supply-index',2,'data-supply-is-selected',3,'data-supply-source-type',4,'data-supply-type',5],[],e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',7,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,8,e,s,gg)){o2C.wxVkey=1
var x3C=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(o2C,x3C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
_(eZC,b1C)
var o4C=_n('view')
_rz(z,o4C,'class',12,e,s,gg)
var f5C=_n('view')
_rz(z,f5C,'class',13,e,s,gg)
var c6C=_n('view')
_rz(z,c6C,'class',14,e,s,gg)
var h7C=_oz(z,15,e,s,gg)
_(c6C,h7C)
_(f5C,c6C)
var o8C=_mz(z,'view',['bind:tap',16,'class',1],[],e,s,gg)
var c9C=_oz(z,18,e,s,gg)
_(o8C,c9C)
var o0C=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(o8C,o0C)
_(f5C,o8C)
_(o4C,f5C)
var lAD=_n('view')
_rz(z,lAD,'class',21,e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',22,e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',23,e,s,gg)
var eDD=_n('text')
var bED=_oz(z,24,e,s,gg)
_(eDD,bED)
_(tCD,eDD)
_(aBD,tCD)
var oFD=_n('view')
_rz(z,oFD,'class',25,e,s,gg)
var xGD=_n('text')
var oHD=_oz(z,26,e,s,gg)
_(xGD,oHD)
_(oFD,xGD)
_(aBD,oFD)
_(lAD,aBD)
var fID=_mz(z,'button',['bind:tap',27,'class',1,'data-index',2,'data-supply-id',3,'data-type',4,'openType',5],[],e,s,gg)
var cJD=_oz(z,33,e,s,gg)
_(fID,cJD)
_(lAD,fID)
_(o4C,lAD)
_(eZC,o4C)
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'] = [$gwx103_XC_6, './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml'] = $gwx103_XC_6( './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxss'] = setCssToHead([".",[1],"supply-card{background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;height:",[0,402],";margin:",[0,20],";overflow:hidden}\n.",[1],"supply-card .",[1],"aggregate-banner{font-size:0;height:",[0,233],";margin:",[0,2]," ",[0,2]," 0;width:auto}\n.",[1],"supply-card .",[1],"aggregate-banner .",[1],"activity-img{border-top-left-radius:",[0,14],";border-top-right-radius:",[0,14],";height:",[0,233],";width:100%}\n.",[1],"supply-card .",[1],"supply-info{border-radius:",[0,14],";box-sizing:border-box;padding:",[0,20]," ",[0,24]," ",[0,24],";width:",[0,710],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header{align-items:center;display:flex;justify-content:space-between}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-title{color:#121924;font-size:",[0,32],";font-weight:600;line-height:",[0,46],";max-width:",[0,420],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-explain{align-items:center;color:#818387;display:flex;font-size:",[0,26],";font-weight:400;line-height:",[0,26],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-explain .",[1],"arrow{height:",[0,22],";width:",[0,22],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail{align-items:flex-end;display:flex;height:",[0,76],";justify-content:space-between;margin-top:",[0,4],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content{align-items:flex-start;background-color:#fff;display:flex;flex-direction:column;height:",[0,76],";justify-content:space-between}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-desc{border:",[0,2]," solid rgba(242,0,0,.5);border-radius:",[0,6],";box-sizing:border-box;color:#f20000;display:inline-block;font-size:",[0,22],";font-weight:500;line-height:",[0,30],";max-width:",[0,420],";overflow:hidden;padding:0 ",[0,6],";text-overflow:ellipsis;vertical-align:bottom;visibility:hidden;white-space:nowrap}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-desc.",[1],"visible{visibility:unset}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-time{color:#818387;font-size:",[0,24],";font-weight:400;line-height:",[0,24],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"share-btn{background-color:#ffd900;color:#000;font-size:",[0,28],";font-weight:500;height:",[0,68],";width:",[0,200],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"share-btn-mtpt{background:#ffd900;border-radius:",[0,35],";color:rgba(0,0,0,.8);font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:700;height:",[0,68],";letter-spacing:0;margin-left:unset;margin-right:unset;overflow:hidden;padding:0 ",[0,30],";width:",[0,200],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"button-reset:after{border:none}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-aggregated/index.wxss"});
}$gwx103_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_7 || [];
function gz$gwx103_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'supply-card supply-mv '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'normal']]])
Z([[2,'?:'],[[7],[3,'isSelected']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Fixed']],[[6],[[7],[3,'ESupplyCardPositionType']],[3,'Normal']]])
Z([[6],[[7],[3,'supplyInfo']],[3,'supplyId']])
Z([[7],[3,'index']])
Z([[7],[3,'isSelected']])
Z([[6],[[7],[3,'supplyInfo']],[3,'sourceType']])
Z([[6],[[7],[3,'supplyInfo']],[3,'type']])
Z([3,'onShareBtnClick'])
Z([3,'sku-banner-wrap'])
Z([3,'sku-banner'])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'skuSupply']],[3,'itemList']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'sku-card'])
Z([3,'sku-container'])
Z([3,'sku-detail'])
Z([3,'sku-img'])
Z([1,false])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'itemImageUrl']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'incomeAmount']],[1,0]])
Z([3,'income-amount'])
Z([a,[3,'赚¥'],[[12],[[6],[[7],[3,'util']],[3,'subZeroAndDot']],[[5],[[12],[[7],[3,'fen2Yuan']],[[5],[[6],[[7],[3,'item']],[3,'incomeAmount']]]]]]])
Z([3,'sku-info'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'sku-title'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'sku-price-wrap'])
Z([[6],[[7],[3,'item']],[3,'salesPrice']])
Z([3,'sku-price'])
Z([3,'￥'])
Z([3,'sku-price-yuan'])
Z([a,[[12],[[6],[[7],[3,'formatPrice']],[3,'skuPriceYuan']],[[5],[[6],[[7],[3,'item']],[3,'salesPrice']]]]])
Z([a,[[12],[[6],[[7],[3,'formatPrice']],[3,'skuPriceFen']],[[5],[[6],[[7],[3,'item']],[3,'salesPrice']]]]])
Z([[2,'&&'],[[7],[3,'showSkuOriginalPrice']],[[6],[[7],[3,'item']],[3,'originalPriceByFen']]])
Z([3,'sku-origin-price'])
Z([a,[3,'¥'],[[12],[[6],[[7],[3,'util']],[3,'subZeroAndDot']],[[5],[[12],[[7],[3,'fen2Yuan']],[[5],[[6],[[7],[3,'item']],[3,'originalPriceByFen']]]]]]])
Z([[2,'&&'],[[7],[3,'showSkuDiscount']],[[6],[[7],[3,'item']],[3,'discount']]])
Z([3,'sku-discount'])
Z([a,[[6],[[7],[3,'item']],[3,'discount']]])
Z([3,'supply-info'])
Z([3,'info-header'])
Z([3,'supply-title-tag'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'tagList']],[3,'length']],[1,0]])
Z([[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'tagList']])
Z(z[11])
Z([3,'supply-tag'])
Z([a,[3,'background:'],[[6],[[7],[3,'item']],[3,'backgroundColor']]])
Z([3,'tag-img'])
Z(z[17])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([a,z[26][1]])
Z([3,'supply-title'])
Z([a,[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'title']]])
Z([3,'openExplainPopup'])
Z([3,'supply-explain'])
Z([3,'推广说明'])
Z([3,'arrow'])
Z([[7],[3,'rightGrayArrow']])
Z([3,'info-detail'])
Z([3,'detail-content'])
Z([a,[3,'supply-desc '],[[2,'?:'],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'desc']],[1,'visible'],[1,'']]])
Z([a,[[2,'||'],[[7],[3,'localIncomeTag']],[[6],[[6],[[7],[3,'supplyInfo']],[3,'feedCard']],[3,'desc']]]])
Z([3,'supply-time'])
Z([a,[[2,'||'],[[7],[3,'localEffectiveTimeDesc']],[1,'有效期：长期有效']]])
Z(z[7])
Z([3,'share-btn'])
Z([3,'推广赚更多'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_7=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_7_1()
var oLD=_mz(z,'view',['class',0,'data-position-type',1,'data-supply-id',1,'data-supply-index',2,'data-supply-is-selected',3,'data-supply-source-type',4,'data-supply-type',5],[],e,s,gg)
var cMD=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var oND=_n('view')
_rz(z,oND,'class',9,e,s,gg)
var lOD=_v()
_(oND,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_v()
_(bSD,xUD)
if(_oz(z,12,eRD,tQD,gg)){xUD.wxVkey=1
var oVD=_n('view')
_rz(z,oVD,'class',13,eRD,tQD,gg)
var fWD=_n('view')
_rz(z,fWD,'class',14,eRD,tQD,gg)
var cXD=_n('view')
_rz(z,cXD,'class',15,eRD,tQD,gg)
var oZD=_mz(z,'image',['class',16,'lazyLoad',1,'mode',2,'src',3],[],eRD,tQD,gg)
_(cXD,oZD)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,20,eRD,tQD,gg)){hYD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',21,eRD,tQD,gg)
var o2D=_oz(z,22,eRD,tQD,gg)
_(c1D,o2D)
_(hYD,c1D)
}
hYD.wxXCkey=1
_(fWD,cXD)
var l3D=_n('view')
_rz(z,l3D,'class',23,eRD,tQD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,24,eRD,tQD,gg)){a4D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',25,eRD,tQD,gg)
var e6D=_oz(z,26,eRD,tQD,gg)
_(t5D,e6D)
_(a4D,t5D)
}
var b7D=_n('view')
_rz(z,b7D,'class',27,eRD,tQD,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,28,eRD,tQD,gg)){o8D.wxVkey=1
var o0D=_n('text')
_rz(z,o0D,'class',29,eRD,tQD,gg)
var cBE=_oz(z,30,eRD,tQD,gg)
_(o0D,cBE)
var hCE=_n('text')
_rz(z,hCE,'class',31,eRD,tQD,gg)
var oDE=_oz(z,32,eRD,tQD,gg)
_(hCE,oDE)
_(o0D,hCE)
var cEE=_oz(z,33,eRD,tQD,gg)
_(o0D,cEE)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,34,eRD,tQD,gg)){fAE.wxVkey=1
var oFE=_n('text')
_rz(z,oFE,'class',35,eRD,tQD,gg)
var lGE=_oz(z,36,eRD,tQD,gg)
_(oFE,lGE)
_(fAE,oFE)
}
fAE.wxXCkey=1
_(o8D,o0D)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,37,eRD,tQD,gg)){x9D.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',38,eRD,tQD,gg)
var tIE=_oz(z,39,eRD,tQD,gg)
_(aHE,tIE)
_(x9D,aHE)
}
o8D.wxXCkey=1
x9D.wxXCkey=1
_(l3D,b7D)
a4D.wxXCkey=1
_(fWD,l3D)
_(oVD,fWD)
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return bSD
}
lOD.wxXCkey=4
_2z(z,10,aPD,e,s,gg,lOD,'item','index','index')
_(cMD,oND)
_(oLD,cMD)
var eJE=_n('view')
_rz(z,eJE,'class',40,e,s,gg)
var bKE=_n('view')
_rz(z,bKE,'class',41,e,s,gg)
var oLE=_n('view')
_rz(z,oLE,'class',42,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,43,e,s,gg)){xME.wxVkey=1
var oNE=_v()
_(xME,oNE)
var fOE=function(hQE,cPE,oRE,gg){
var oTE=_mz(z,'view',['class',46,'style',1],[],hQE,cPE,gg)
var lUE=_mz(z,'image',['class',48,'lazyLoad',1,'mode',2,'src',3],[],hQE,cPE,gg)
_(oTE,lUE)
var aVE=_oz(z,52,hQE,cPE,gg)
_(oTE,aVE)
_(oRE,oTE)
return oRE
}
oNE.wxXCkey=4
_2z(z,44,fOE,e,s,gg,oNE,'item','index','index')
}
var tWE=_n('view')
_rz(z,tWE,'class',53,e,s,gg)
var eXE=_oz(z,54,e,s,gg)
_(tWE,eXE)
_(oLE,tWE)
xME.wxXCkey=1
xME.wxXCkey=3
_(bKE,oLE)
var bYE=_mz(z,'view',['bind:tap',55,'class',1],[],e,s,gg)
var oZE=_oz(z,57,e,s,gg)
_(bYE,oZE)
var x1E=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(bYE,x1E)
_(bKE,bYE)
_(eJE,bKE)
var o2E=_n('view')
_rz(z,o2E,'class',60,e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',61,e,s,gg)
var c4E=_n('view')
_rz(z,c4E,'class',62,e,s,gg)
var h5E=_n('text')
var o6E=_oz(z,63,e,s,gg)
_(h5E,o6E)
_(c4E,h5E)
_(f3E,c4E)
var c7E=_n('view')
_rz(z,c7E,'class',64,e,s,gg)
var o8E=_n('text')
var l9E=_oz(z,65,e,s,gg)
_(o8E,l9E)
_(c7E,o8E)
_(f3E,c7E)
_(o2E,f3E)
var a0E=_mz(z,'view',['bind:tap',66,'class',1],[],e,s,gg)
var tAF=_oz(z,68,e,s,gg)
_(a0E,tAF)
_(o2E,a0E)
_(eJE,o2E)
_(oLD,eJE)
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'] = [$gwx103_XC_7, './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml'] = $gwx103_XC_7( './yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxss'] = setCssToHead([".",[1],"supply-card{background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;margin:",[0,20],";overflow:hidden}\n.",[1],"supply-card .",[1],"sku-banner-wrap{background:rgba(255,217,0,.3);font-size:0;padding:",[0,12],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner{align-items:center;border-top-left-radius:",[0,14],";border-top-right-radius:",[0,14],";box-sizing:border-box;display:flex;font-size:0;justify-content:space-around}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card{align-items:center;background-color:#fff;border-radius:",[0,8],";display:flex;flex:1;justify-content:center;margin:0 ",[0,12]," 0 0;overflow:hidden}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container{align-items:center;border-radius:",[0,8],";box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;padding:",[0,6],";width:",[0,221],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail{border-radius:",[0,8],";height:",[0,208],";overflow:hidden;position:relative;width:",[0,208],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail .",[1],"sku-img{border-top-left-radius:",[0,8],";height:",[0,208],";width:",[0,208],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail .",[1],"income-amount{align-items:center;background-image:linear-gradient(136deg,#ff4d00,red 97%);border:",[0,2]," solid #fff;border-radius:",[0,8],";color:#fff;display:flex;flex-wrap:nowrap;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;height:",[0,38],";left:",[0,-1],";letter-spacing:0;padding:",[0,2]," ",[0,8],";position:absolute;top:",[0,-2],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail .",[1],"income-amount .",[1],"icon{align-items:center;box-sizing:border-box;color:#fff;display:flex;flex-shrink:0;font-weight:700;font-weight:500;height:100%;justify-content:center;padding-right:",[0,4],";position:relative;width:",[0,46],";z-index:10}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail .",[1],"income-amount .",[1],"icon:before{background-image:linear-gradient(90deg,#f90,#ff5e00);content:\x22\x22;height:100%;left:0;position:absolute;top:0;width:",[0,34],";z-index:-1}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-detail .",[1],"income-amount .",[1],"icon:after{border-color:transparent #ff5e00;border-style:solid;border-width:",[0,18]," 0 ",[0,18]," ",[0,12],";content:\x22\x22;height:0;left:",[0,34],";position:absolute;top:0;width:0;z-index:-1}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-info{height:",[0,116],";margin-top:",[0,8],";overflow:hidden;width:",[0,208],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-info .",[1],"sku-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#121924;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;overflow:hidden;text-overflow:ellipsis}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-info .",[1],"sku-price-wrap{align-items:center;color:red;display:flex;font-size:",[0,28],";font-weight:600}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-info .",[1],"sku-discount{border:1px solid rgba(242,0,0,.18);border-radius:",[0,8],";color:#f20000;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";letter-spacing:0;line-height:",[0,32],";margin-left:",[0,8],";text-align:center;width:",[0,71],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-info .",[1],"sku-origin-price{color:#909399;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,33],";margin-left:",[0,8],";text-decoration:line-through}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-price{font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card .",[1],"sku-container .",[1],"sku-price-yuan{font-size:",[0,36],";line-height:",[0,50],"}\n.",[1],"supply-card .",[1],"sku-banner-wrap .",[1],"sku-banner .",[1],"sku-card:last-of-type{margin:",[0,0],"}\n.",[1],"supply-card .",[1],"supply-info{border-radius:",[0,14],";box-sizing:border-box;padding:",[0,20]," ",[0,24]," ",[0,24],";width:",[0,710],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header{align-items:center;display:flex;justify-content:space-between}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-title-tag{display:flex}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-title{color:#121924;font-size:",[0,32],";font-weight:600;line-height:",[0,46],";margin-left:",[0,4],";max-width:",[0,380],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-tag{align-items:center;border-radius:",[0,20],";color:#0081eb;display:flex;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,38],";letter-spacing:0;padding:",[0,2]," ",[0,10],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-tag .",[1],"tag-img{height:",[0,32],";width:",[0,32],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-explain{align-items:center;color:#818387;display:flex;font-size:",[0,26],";font-weight:400;line-height:",[0,26],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-header .",[1],"supply-explain .",[1],"arrow{height:",[0,22],";width:",[0,22],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail{align-items:flex-end;display:flex;height:",[0,76],";justify-content:space-between;margin-top:",[0,4],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content{align-items:flex-start;background-color:#fff;display:flex;flex-direction:column;height:",[0,76],";justify-content:space-between}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-desc{border:1px solid rgba(242,0,0,.3);border-radius:",[0,6],";box-sizing:border-box;color:#f20000;display:inline-block;font-size:",[0,22],";font-weight:500;line-height:",[0,30],";max-width:",[0,420],";overflow:hidden;padding:0 ",[0,6],";text-overflow:ellipsis;vertical-align:bottom;visibility:hidden;white-space:nowrap}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-desc.",[1],"visible{visibility:unset}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"detail-content .",[1],"supply-time{color:#818387;font-size:",[0,24],";font-weight:400;line-height:",[0,24],"}\n.",[1],"supply-card .",[1],"supply-info .",[1],"info-detail .",[1],"share-btn{background:#ffd900;border-radius:",[0,35],";box-sizing:border-box;color:rgba(0,0,0,.8);font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:700;height:",[0,68],";letter-spacing:0;overflow:hidden;padding:",[0,14]," ",[0,30],";text-align:center;white-space:nowrap;width:",[0,200],"}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/components/supply-card-list/components/supply-card-single/index.wxss"});
}$gwx103_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_8 || [];
function gz$gwx103_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supply-card-list-container'])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]]])
Z([3,'分销标题'])
Z([3,'introduction'])
Z([3,'aspectFit'])
Z([[7],[3,'introductionSelectedActivity']])
Z([3,'selected-supply-card'])
Z([3,'openExplainPopup'])
Z([3,'onSelectedSupplyShare'])
Z([1,0])
Z([1,true])
Z([[7],[3,'selectedSupply']])
Z([[2,'&&'],[[7],[3,'selectedSupply']],[[2,'==='],[[6],[[7],[3,'selectedSupply']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'SINGLE']]]])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[7],[3,'introductionSelectedSku']])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,''])
Z([[6],[[7],[3,'selectedSupply']],[3,'skuSupply']])
Z([[6],[[7],[3,'selectedSupply']],[3,'supplyId']])
Z([[2,'>'],[[6],[[7],[3,'supplyList']],[3,'length']],[1,0]])
Z(z[2])
Z([3,'introduction-copywriting'])
Z(z[4])
Z([[7],[3,'introductionCopywriting']])
Z([3,'supply-card-list'])
Z([[7],[3,'supplyList']])
Z([3,'supplyId'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[[6],[[7],[3,'ESupplyOrganizeType']],[3,'GROUP']]])
Z(z[7])
Z([3,'onShareBtnClick'])
Z([[7],[3,'index']])
Z([1,false])
Z([[7],[3,'item']])
Z(z[7])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_8=true;
var x=['./yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_8_1()
var bCF=_n('view')
_rz(z,bCF,'class',0,e,s,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
var oFF=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oDF,oFF)
var fGF=_n('view')
_rz(z,fGF,'class',6,e,s,gg)
var cHF=_mz(z,'ffaf',['bind:explain',7,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],e,s,gg)
_(fGF,cHF)
_(oDF,fGF)
}
else if(_oz(z,12,e,s,gg)){oDF.wxVkey=2
var hIF=_mz(z,'image',['alt',13,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oDF,hIF)
var oJF=_n('view')
_rz(z,oJF,'class',17,e,s,gg)
var cKF=_mz(z,'bbea',['bind:share',18,'index',1,'isEmbed',2,'lxMcBid',3,'skuItem',4,'supplyId',5],[],e,s,gg)
_(oJF,cKF)
_(oDF,oJF)
}
var xEF=_v()
_(bCF,xEF)
if(_oz(z,24,e,s,gg)){xEF.wxVkey=1
var oLF=_mz(z,'image',['alt',25,'class',1,'mode',2,'src',3],[],e,s,gg)
_(xEF,oLF)
var lMF=_n('view')
_rz(z,lMF,'class',29,e,s,gg)
var aNF=_v()
_(lMF,aNF)
var tOF=function(bQF,ePF,oRF,gg){
var oTF=_v()
_(oRF,oTF)
if(_oz(z,32,bQF,ePF,gg)){oTF.wxVkey=1
var fUF=_mz(z,'ffaf',['bind:explain',33,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],bQF,ePF,gg)
_(oTF,fUF)
}
else{oTF.wxVkey=2
var cVF=_mz(z,'dcdj',['bind:explain',38,'bind:share',1,'index',2,'isSelected',3,'supplyInfo',4],[],bQF,ePF,gg)
_(oTF,cVF)
}
oTF.wxXCkey=1
oTF.wxXCkey=3
oTF.wxXCkey=3
return oRF
}
aNF.wxXCkey=4
_2z(z,30,tOF,e,s,gg,aNF,'item','index','supplyId')
_(xEF,lMF)
}
oDF.wxXCkey=1
oDF.wxXCkey=3
oDF.wxXCkey=3
xEF.wxXCkey=1
xEF.wxXCkey=3
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = [$gwx103_XC_8, './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml'] = $gwx103_XC_8( './yxgh-side-hustles/pages/index/components/supply-card-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/components/supply-card-list/index.wxss'] = setCssToHead([".",[1],"supply-card-list-container{align-items:center;display:flex;flex-direction:column}\n.",[1],"supply-card-list-container .",[1],"introduction{height:",[0,69],";margin:",[0,18]," auto}\n.",[1],"supply-card-list-container .",[1],"introduction-copywriting{height:",[0,69],";margin:",[0,48]," auto 0}\n.",[1],"supply-card-list-container .",[1],"supply-card-list{min-height:",[0,402],"}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/components/supply-card-list/index.wxss"});
}$gwx103_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_9 || [];
function gz$gwx103_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isErrorOccurs']])
Z([3,'onClickBackBtn'])
Z([3,'left-black-arrow-wrap'])
Z([a,[3,'top: '],[[7],[3,'statusBarHeight']],[3,'rpx; height: '],[[7],[3,'navBarHeight']],[3,'rpx;']])
Z([3,'left-black-arrow'])
Z([3,'onRefresh'])
Z([3,'side-hustles-container'])
Z([3,'banner'])
Z([3,'背景图'])
Z([3,'bg'])
Z([3,'aspectFill'])
Z([[7],[3,'imgBanner']])
Z(z[1])
Z([3,'left-white-arrow-wrap'])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4],z[3][5]])
Z([3,'返回按钮'])
Z([3,'left-white-arrow'])
Z(z[10])
Z([[7],[3,'leftWhiteArrow']])
Z([3,'content'])
Z([3,'shareIfSigned'])
Z([3,'navigateIfSigned'])
Z([3,'openExplainPopup'])
Z([[7],[3,'selectedSupply']])
Z([[7],[3,'supplyList']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'supplyList']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'selectedSupply']],[3,'supplyId']]]])
Z([3,'no-supply-container'])
Z([3,'no-supply'])
Z([3,'no-supply-img'])
Z(z[10])
Z([[7],[3,'empty']])
Z([[7],[3,'isPageReady']])
Z([3,'no-supply-text'])
Z([3,'暂时没有推广活动'])
Z(z[31])
Z([3,'footer'])
Z([3,'copywriting-title'])
Z([1,true])
Z([3,'规则说明：\n'])
Z([3,'copywriting-detail'])
Z(z[37])
Z([a,[[7],[3,'ruleDesc']]])
Z([3,'__fst_judge_target'])
Z([3,'display:hidden;'])
Z([[7],[3,'showExplainPopup']])
Z(z[37])
Z([3,'rule-explain'])
Z([3,'closeExplainPopup'])
Z([3,'mask'])
Z(z[19])
Z([3,'title'])
Z([3,'推广说明'])
Z([3,'rules-text'])
Z(z[37])
Z([a,[[7],[3,'promotionExplain']]])
Z(z[47])
Z([3,'button'])
Z([3,'我知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_9=true;
var x=['./yxgh-side-hustles/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_9_1()
var cYF=_n('view')
var oZF=_v()
_(cYF,oZF)
if(_oz(z,0,e,s,gg)){oZF.wxVkey=1
var l1F=_n('view')
var a2F=_mz(z,'view',['bind:tap',1,'class',1,'style',2],[],e,s,gg)
var t3F=_n('view')
_rz(z,t3F,'class',4,e,s,gg)
_(a2F,t3F)
_(l1F,a2F)
var e4F=_n('dggb')
_rz(z,e4F,'bindaction',5,e,s,gg)
_(l1F,e4F)
_(oZF,l1F)
}
else{oZF.wxVkey=2
var b5F=_n('view')
_rz(z,b5F,'class',6,e,s,gg)
var o6F=_n('view')
_rz(z,o6F,'class',7,e,s,gg)
var x7F=_mz(z,'image',['alt',8,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o6F,x7F)
var o8F=_mz(z,'view',['bind:tap',12,'class',1,'style',2],[],e,s,gg)
var f9F=_mz(z,'image',['alt',15,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o8F,f9F)
_(o6F,o8F)
_(b5F,o6F)
var c0F=_n('view')
_rz(z,c0F,'class',19,e,s,gg)
var cCG=_mz(z,'deij',['bind:shareclick',20,'bind:shareclicktonavigate',1,'bind:showexplain',2,'selectedSupply',3,'supplyList',4],[],e,s,gg)
_(c0F,cCG)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,25,e,s,gg)){hAG.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',26,e,s,gg)
var lEG=_n('view')
_rz(z,lEG,'class',27,e,s,gg)
var tGG=_mz(z,'image',['class',28,'mode',1,'src',2],[],e,s,gg)
_(lEG,tGG)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,31,e,s,gg)){aFG.wxVkey=1
var eHG=_n('view')
_rz(z,eHG,'class',32,e,s,gg)
var bIG=_oz(z,33,e,s,gg)
_(eHG,bIG)
_(aFG,eHG)
}
aFG.wxXCkey=1
_(oDG,lEG)
_(hAG,oDG)
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,34,e,s,gg)){oBG.wxVkey=1
var oJG=_n('view')
_rz(z,oJG,'class',35,e,s,gg)
var xKG=_mz(z,'text',['class',36,'decode',1],[],e,s,gg)
var oLG=_oz(z,38,e,s,gg)
_(xKG,oLG)
_(oJG,xKG)
var fMG=_mz(z,'text',['class',39,'decode',1],[],e,s,gg)
var cNG=_oz(z,41,e,s,gg)
_(fMG,cNG)
_(oJG,fMG)
_(oBG,oJG)
}
hAG.wxXCkey=1
hAG.wxXCkey=3
oBG.wxXCkey=1
_(b5F,c0F)
_(oZF,b5F)
}
var hOG=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
_(cYF,hOG)
oZF.wxXCkey=1
oZF.wxXCkey=3
oZF.wxXCkey=3
_(r,cYF)
var oXF=_v()
_(r,oXF)
if(_oz(z,44,e,s,gg)){oXF.wxVkey=1
var oPG=_mz(z,'view',['catchtouchmove',45,'class',1],[],e,s,gg)
var cQG=_mz(z,'view',['bind:tap',47,'class',1],[],e,s,gg)
_(oPG,cQG)
var oRG=_n('view')
_rz(z,oRG,'class',49,e,s,gg)
var lSG=_n('view')
_rz(z,lSG,'class',50,e,s,gg)
var aTG=_oz(z,51,e,s,gg)
_(lSG,aTG)
_(oRG,lSG)
var tUG=_mz(z,'scroll-view',['class',52,'scrollY',1],[],e,s,gg)
var eVG=_n('text')
var bWG=_oz(z,54,e,s,gg)
_(eVG,bWG)
_(tUG,eVG)
_(oRG,tUG)
var oXG=_mz(z,'view',['bind:tap',55,'class',1],[],e,s,gg)
var xYG=_oz(z,57,e,s,gg)
_(oXG,xYG)
_(oRG,oXG)
_(oPG,oRG)
_(oXF,oPG)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/index.wxml'] = [$gwx103_XC_9, './yxgh-side-hustles/pages/index/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/index.wxml'] = $gwx103_XC_9( './yxgh-side-hustles/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/index.wxss'] = setCssToHead(["body{background-color:#e60655}\n.",[1],"left-black-arrow-wrap{display:flex;flex-direction:column;height:",[0,48],";justify-content:center;left:",[0,34],";position:fixed;top:",[0,40],";width:",[0,48],";z-index:999}\n.",[1],"left-black-arrow-wrap .",[1],"left-black-arrow{border-left:",[0,4]," solid #000;border-top:",[0,4]," solid #000;height:",[0,20],";transform:rotate(-45deg);width:",[0,20],"}\n.",[1],"rule-explain{position:fixed;z-index:999}\n.",[1],"rule-explain,.",[1],"rule-explain .",[1],"mask{height:100%;left:0;top:0;width:100%}\n.",[1],"rule-explain .",[1],"mask{background:#000;opacity:.8;position:absolute}\n.",[1],"rule-explain .",[1],"content{background:#fff;border-top-left-radius:",[0,18],";border-top-right-radius:",[0,18],";bottom:0;left:0;padding:",[0,36]," ",[0,30]," 0;position:absolute}\n.",[1],"rule-explain .",[1],"content .",[1],"title{color:#121924;font-size:",[0,36],";font-weight:700;margin-bottom:",[0,66],";text-align:center}\n.",[1],"rule-explain .",[1],"content .",[1],"rules-text{height:50vh;overflow-y:scroll}\n.",[1],"rule-explain .",[1],"content .",[1],"button{background:#f8d147;border-radius:",[0,45],";color:#000;font-size:",[0,32],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin:",[0,46]," auto calc(",[0,18]," + env(safe-area-inset-bottom));text-align:center;width:",[0,690],"}\n.",[1],"side-hustles-container{display:flex;flex-direction:column;min-height:100vh}\n.",[1],"side-hustles-container .",[1],"banner{background-color:#ec0b39;border:0;height:",[0,592],";position:relative}\n.",[1],"side-hustles-container .",[1],"banner .",[1],"bg{height:",[0,592],";width:",[0,750],"}\n.",[1],"side-hustles-container .",[1],"banner .",[1],"left-white-arrow-wrap{align-items:center;display:flex;flex-direction:column;justify-content:center;left:",[0,16],";position:absolute}\n.",[1],"side-hustles-container .",[1],"banner .",[1],"left-white-arrow-wrap .",[1],"left-white-arrow{height:",[0,48],";width:",[0,48],"}\n.",[1],"side-hustles-container .",[1],"content{background-image:linear-gradient(#ec0b39,#e60655);border:0;display:flex;flex:1;flex-direction:column}\n.",[1],"side-hustles-container .",[1],"content .",[1],"income-card{background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;display:flex;flex-direction:column;height:",[0,188],";justify-content:space-between;margin:",[0,20]," ",[0,20]," ",[0,0],";overflow:hidden;padding:",[0,18]," ",[0,24],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"income-card .",[1],"card-head{display:flex;justify-content:space-between}\n.",[1],"side-hustles-container .",[1],"content .",[1],"income-card .",[1],"card-head .",[1],"title{color:#121924;font-size:",[0,32],";font-weight:500}\n.",[1],"side-hustles-container .",[1],"content .",[1],"income-card .",[1],"card-head .",[1],"visit-history{align-items:center;color:#818387;display:flex;font-size:",[0,26],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"income-card .",[1],"card-head .",[1],"visit-history .",[1],"right-gray-arrow{height:",[0,22],";width:",[0,22],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"footer{box-sizing:border-box;color:#fff;margin:",[0,18]," 0 calc(env(safe-area-inset-bottom) + ",[0,36],");padding:0 ",[0,20],";width:",[0,750],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"footer .",[1],"copywriting-title{font-size:",[0,28],";font-weight:600;line-height:",[0,46],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"footer .",[1],"copywriting-detail{font-size:",[0,26],";font-weight:400;line-height:",[0,40],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"no-supply-container{box-sizing:border-box;height:",[0,476],";margin-top:",[0,20],";padding:0 ",[0,20],";width:",[0,750],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"no-supply-container .",[1],"no-supply{align-items:center;background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;display:flex;flex-direction:column;height:100%;justify-content:center;padding:",[0,36]," 0 ",[0,62],";width:auto}\n.",[1],"side-hustles-container .",[1],"content .",[1],"no-supply-container .",[1],"no-supply-img{height:",[0,220],";margin-bottom:",[0,28],";width:",[0,300],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"no-supply-container .",[1],"no-supply-text{color:#909399;font-size:",[0,26],";font-weight:400;line-height:",[0,32],";margin-bottom:",[0,30],"}\n.",[1],"side-hustles-container .",[1],"content .",[1],"no-supply-container .",[1],"no-supply-btn{background-color:#ffd900;color:rgba(0,0,0,.8);font-size:",[0,28],";font-weight:500;height:",[0,68],";line-height:",[0,40],";width:",[0,200],"}\n.",[1],"explain-popup{display:flex;flex-direction:column;height:72vh}\n.",[1],"explain-popup .",[1],"explain-title{align-items:center;color:#121924;display:flex;font-size:",[0,34],";font-weight:500;height:",[0,108],";justify-content:center;width:100%}\n.",[1],"explain-popup .",[1],"explain-content{flex:1;overflow-y:auto;padding:0 ",[0,36]," ",[0,40],"}\n.",[1],"explain-popup .",[1],"explain-confirm{align-items:center;background-color:#fff;box-shadow:0 -1px 0 0 #f0f1f2;display:flex;height:",[0,126],";justify-content:center;width:100%}\n.",[1],"explain-popup .",[1],"explain-confirm .",[1],"confirm-btn{background-color:#ffd900;color:#121924;height:",[0,90],";width:",[0,702],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./yxgh-side-hustles/pages/index/index.wxss:1:1)",{path:"./yxgh-side-hustles/pages/index/index.wxss"});
}$gwx103_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_10 || [];
function gz$gwx103_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-list-container'])
Z([[7],[3,'isErrorOccurs']])
Z([3,'onRefresh'])
Z([[7],[3,'bannerImg']])
Z([3,'banner'])
Z(z[4])
Z([3,'widthFix'])
Z(z[3])
Z([[7],[3,'shouldShowFilters']])
Z([3,'filter-list'])
Z(z[9])
Z([[2,'&&'],[[7],[3,'districts']],[[6],[[7],[3,'districts']],[3,'length']]])
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'districts']])
Z([[2,'==='],[1,'area'],[[7],[3,'currentFilterId']]])
Z([3,'area'])
Z([3,'全城'])
Z([[2,'&&'],[[7],[3,'categories']],[[6],[[7],[3,'categories']],[3,'length']]])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[7],[3,'categories']])
Z([[2,'==='],[1,'category'],[[7],[3,'currentFilterId']]])
Z([3,'category'])
Z([3,'美食'])
Z([[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]])
Z([3,'onCardClick'])
Z([3,'content-wrap'])
Z([[7],[3,'itemList']])
Z([[7],[3,'supplyId']])
Z([[7],[3,'isLoading']])
Z([3,'loading-text'])
Z([3,'加载中...'])
Z([[2,'&&'],[[7],[3,'isFullyLoaded']],[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[1,0]]])
Z(z[33])
Z([3,'已经到底啦'])
Z([[2,'!'],[[7],[3,'isLoading']]])
Z(z[29])
Z([3,'no-data'])
Z([3,'img'])
Z([3,'aspectFill'])
Z([[7],[3,'imgNoData']])
Z([3,'desc'])
Z([3,'暂无商品'])
Z([3,'bottom-white'])
Z([3,'__fst_judge_target'])
Z([3,'display:hidden;'])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_10=true;
var x=['./yxgh-side-hustles/pages/index/skuList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_10_1()
var f1G=_n('view')
_rz(z,f1G,'class',0,e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,1,e,s,gg)){c2G.wxVkey=1
var h3G=_n('dggb')
_rz(z,h3G,'bindaction',2,e,s,gg)
_(c2G,h3G)
}
else{c2G.wxVkey=2
var o4G=_v()
_(c2G,o4G)
if(_oz(z,3,e,s,gg)){o4G.wxVkey=1
var l7G=_mz(z,'image',['alt',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o4G,l7G)
}
var c5G=_v()
_(c2G,c5G)
if(_oz(z,8,e,s,gg)){c5G.wxVkey=1
var a8G=_mz(z,'view',['class',9,'id',1],[],e,s,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,11,e,s,gg)){t9G.wxVkey=1
var bAH=_mz(z,'icfh',['bind:change',12,'bind:close',1,'bind:focused',2,'districtData',3,'isActivated',4,'name',5,'placeholder',6],[],e,s,gg)
_(t9G,bAH)
}
var e0G=_v()
_(a8G,e0G)
if(_oz(z,19,e,s,gg)){e0G.wxVkey=1
var oBH=_mz(z,'eegd',['bind:change',20,'bind:close',1,'bind:focused',2,'categoryData',3,'isActivated',4,'name',5,'placeholder',6],[],e,s,gg)
_(e0G,oBH)
}
t9G.wxXCkey=1
t9G.wxXCkey=3
e0G.wxXCkey=1
e0G.wxXCkey=3
_(c5G,a8G)
}
var o6G=_v()
_(c2G,o6G)
if(_oz(z,27,e,s,gg)){o6G.wxVkey=1
var fEH=_mz(z,'dadh',['bind:onCardClick',28,'customClass',1,'itemList',2,'supplyId',3],[],e,s,gg)
_(o6G,fEH)
var xCH=_v()
_(o6G,xCH)
if(_oz(z,32,e,s,gg)){xCH.wxVkey=1
var cFH=_n('view')
_rz(z,cFH,'class',33,e,s,gg)
var hGH=_oz(z,34,e,s,gg)
_(cFH,hGH)
_(xCH,cFH)
}
var oDH=_v()
_(o6G,oDH)
if(_oz(z,35,e,s,gg)){oDH.wxVkey=1
var oHH=_n('view')
_rz(z,oHH,'class',36,e,s,gg)
var cIH=_oz(z,37,e,s,gg)
_(oHH,cIH)
_(oDH,oHH)
}
xCH.wxXCkey=1
oDH.wxXCkey=1
}
else if(_oz(z,38,e,s,gg)){o6G.wxVkey=2
var oJH=_n('view')
_rz(z,oJH,'class',39,e,s,gg)
var lKH=_n('view')
_rz(z,lKH,'class',40,e,s,gg)
var aLH=_mz(z,'image',['class',41,'mode',1,'src',2],[],e,s,gg)
_(lKH,aLH)
var tMH=_n('view')
_rz(z,tMH,'class',44,e,s,gg)
var eNH=_oz(z,45,e,s,gg)
_(tMH,eNH)
_(lKH,tMH)
_(oJH,lKH)
_(o6G,oJH)
}
var bOH=_n('view')
_rz(z,bOH,'class',46,e,s,gg)
_(c2G,bOH)
var oPH=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
_(c2G,oPH)
o4G.wxXCkey=1
o4G.wxXCkey=3
c5G.wxXCkey=1
c5G.wxXCkey=3
o6G.wxXCkey=1
o6G.wxXCkey=3
o6G.wxXCkey=3
}
c2G.wxXCkey=1
c2G.wxXCkey=3
c2G.wxXCkey=3
_(r,f1G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/skuList.wxml'] = [$gwx103_XC_10, './yxgh-side-hustles/pages/index/skuList.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/skuList.wxml'] = $gwx103_XC_10( './yxgh-side-hustles/pages/index/skuList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/skuList.wxss'] = setCssToHead([".",[1],"sku-list-container{background-color:#fff;font-size:0}\n.",[1],"sku-list-container .",[1],"banner{height:",[0,336],";width:",[0,750],"}\n.",[1],"sku-list-container .",[1],"filter-list{align-items:center;background-color:#fff;display:flex;height:",[0,72],";overflow:visible;position:sticky;top:0;width:100vw;z-index:9}\n.",[1],"sku-list-container .",[1],"content-wrap{min-height:calc(100vh - ",[0,70],")}\n.",[1],"sku-list-container .",[1],"content-wrap .",[1],"no-data{align-items:center;display:flex;flex-flow:column nowrap;height:60vh;justify-content:flex-start}\n.",[1],"sku-list-container .",[1],"content-wrap .",[1],"no-data .",[1],"img{height:",[0,220],";margin-bottom:",[0,28],";margin-top:",[0,180],";width:",[0,300],"}\n.",[1],"sku-list-container .",[1],"content-wrap .",[1],"no-data .",[1],"desc{color:#909399;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-bottom:",[0,30],";text-align:center}\n.",[1],"sku-list-container .",[1],"loading-text{color:#b0b3b8;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin:",[0,48]," 0;text-align:center}\n.",[1],"sku-list-container .",[1],"bottom-white{height:",[0,100],";width:",[0,750],"}\n",],undefined,{path:"./yxgh-side-hustles/pages/index/skuList.wxss"});
}$gwx103_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_11 || [];
function gz$gwx103_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-card-list custom-class'])
Z([[7],[3,'itemList']])
Z([3,'index'])
Z([3,'onCardClick'])
Z([[7],[3,'index']])
Z([[7],[3,'bidForSkuItemClicked']])
Z([[7],[3,'item']])
Z([[7],[3,'supplyId']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_11=true;
var x=['./yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_11_1()
var oRH=_n('view')
_rz(z,oRH,'class',0,e,s,gg)
var fSH=_v()
_(oRH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_mz(z,'bbea',['bind:share',3,'index',1,'lxMcBid',2,'skuItem',3,'supplyId',4],[],oVH,hUH,gg)
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=4
_2z(z,1,cTH,e,s,gg,fSH,'item','index','index')
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = [$gwx103_XC_11, './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = $gwx103_XC_11( './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxss'] = setCssToHead([],undefined,{path:"./yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxss"});
}